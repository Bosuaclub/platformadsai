import * as bizSdk from 'facebook-nodejs-business-sdk';
import {
  CampaignConfig,
  AdSetConfig,
  AdCreativeConfig,
  AdConfig,
  LeadFormConfig,
  CampaignResult,
} from './types';

/**
 * Facebook Ads Client for creating messaging and lead generation campaigns
 */
export class FacebookAdsClient {
  private api: typeof bizSdk;
  private accessToken: string;
  private adAccountId: string;

  constructor(accessToken: string, adAccountId: string) {
    this.accessToken = accessToken;
    this.adAccountId = adAccountId;

    // Initialize Facebook Business SDK
    this.api = bizSdk;
    this.api.FacebookAdsApi.init(accessToken);
  }

  /**
   * Create a complete messaging ad campaign with lead generation
   */
  async createMessagingCampaign(
    campaignConfig: CampaignConfig,
    adSetConfig: AdSetConfig,
    adCreativeConfig: AdCreativeConfig,
    adConfig: AdConfig,
    leadFormConfig?: LeadFormConfig
  ): Promise<CampaignResult> {
    try {
      const result: CampaignResult = {
        campaignId: '',
        adSetId: '',
        adCreativeId: '',
        adId: '',
        success: false,
        errors: [],
      };

      // Step 1: Create Campaign
      console.log('📢 Creating campaign...');
      const campaign = await this.createCampaign(campaignConfig);
      result.campaignId = campaign.id;
      console.log(`✅ Campaign created: ${campaign.id}`);

      // Step 2: Create Lead Form (if needed for LEAD_GENERATION objective)
      if (leadFormConfig && campaignConfig.objective === 'LEAD_GENERATION') {
        console.log('📋 Creating lead form...');
        const leadForm = await this.createLeadForm(adCreativeConfig.pageId, leadFormConfig);
        result.leadFormId = leadForm.id;
        console.log(`✅ Lead form created: ${leadForm.id}`);

        // Update creative config with lead form
        adCreativeConfig.callToAction.value = {
          ...adCreativeConfig.callToAction.value,
          leadGenFormId: leadForm.id,
        };
      }

      // Step 3: Create Ad Set
      console.log('🎯 Creating ad set...');
      const adSet = await this.createAdSet(campaign.id, adSetConfig);
      result.adSetId = adSet.id;
      console.log(`✅ Ad set created: ${adSet.id}`);

      // Step 4: Upload image if URL provided
      if (adCreativeConfig.imageUrl) {
        console.log('🖼️  Uploading image...');
        const imageHash = await this.uploadImage(adCreativeConfig.imageUrl);
        adCreativeConfig.imageHash = imageHash;
        console.log(`✅ Image uploaded: ${imageHash}`);
      }

      // Step 5: Create Ad Creative
      console.log('🎨 Creating ad creative...');
      const adCreative = await this.createAdCreative(adCreativeConfig);
      result.adCreativeId = adCreative.id;
      console.log(`✅ Ad creative created: ${adCreative.id}`);

      // Step 6: Create Ad
      console.log('📣 Creating ad...');
      const ad = await this.createAd(adSet.id, adCreative.id, adConfig);
      result.adId = ad.id;
      console.log(`✅ Ad created: ${ad.id}`);

      result.success = true;
      return result;
    } catch (error: any) {
      console.error('❌ Error creating campaign:', error);
      throw error;
    }
  }

  /**
   * Create a campaign
   */
  private async createCampaign(config: CampaignConfig): Promise<any> {
    const AdAccount = this.api.AdAccount;
    const Campaign = this.api.Campaign;

    const account = new AdAccount(this.adAccountId);

    const params: any = {
      [Campaign.Fields.name]: config.name,
      [Campaign.Fields.objective]: config.objective,
      [Campaign.Fields.status]: config.status,
    };

    if (config.specialAdCategories && config.specialAdCategories.length > 0) {
      params[Campaign.Fields.special_ad_categories] = config.specialAdCategories;
    }

    return await account.createCampaign([], params);
  }

  /**
   * Create an ad set
   */
  private async createAdSet(campaignId: string, config: AdSetConfig): Promise<any> {
    const AdAccount = this.api.AdAccount;
    const AdSet = this.api.AdSet;

    const account = new AdAccount(this.adAccountId);

    const targeting: any = {
      geo_locations: config.targeting.geoLocations,
    };

    if (config.targeting.ageMin) targeting.age_min = config.targeting.ageMin;
    if (config.targeting.ageMax) targeting.age_max = config.targeting.ageMax;
    if (config.targeting.genders) targeting.genders = config.targeting.genders;
    if (config.targeting.locales) targeting.locales = config.targeting.locales;
    if (config.targeting.interests) targeting.interests = config.targeting.interests;
    if (config.targeting.behaviors) targeting.behaviors = config.targeting.behaviors;
    if (config.targeting.flexibleSpec) targeting.flexible_spec = config.targeting.flexibleSpec;
    if (config.targeting.devicePlatforms) targeting.device_platforms = config.targeting.devicePlatforms;
    if (config.targeting.publisherPlatforms) targeting.publisher_platforms = config.targeting.publisherPlatforms;

    const params: any = {
      [AdSet.Fields.name]: config.name,
      [AdSet.Fields.campaign_id]: campaignId,
      [AdSet.Fields.optimization_goal]: config.optimizationGoal,
      [AdSet.Fields.billing_event]: config.billingEvent,
      [AdSet.Fields.targeting]: targeting,
      [AdSet.Fields.status]: 'PAUSED',
    };

    // Budget
    if (config.dailyBudget) {
      params[AdSet.Fields.daily_budget] = config.dailyBudget;
    }
    if (config.lifetimeBudget) {
      params[AdSet.Fields.lifetime_budget] = config.lifetimeBudget;
    }

    // Bid amount
    if (config.bidAmount) {
      params[AdSet.Fields.bid_amount] = config.bidAmount;
    }

    // Time range
    if (config.startTime) {
      params[AdSet.Fields.start_time] = config.startTime.toISOString();
    }
    if (config.endTime) {
      params[AdSet.Fields.end_time] = config.endTime.toISOString();
    }

    // Destination type for messaging
    if (config.destinationType) {
      params.destination_type = config.destinationType;
    }

    return await account.createAdSet([], params);
  }

  /**
   * Create ad creative
   */
  private async createAdCreative(config: AdCreativeConfig): Promise<any> {
    const AdAccount = this.api.AdAccount;
    const AdCreative = this.api.AdCreative;

    const account = new AdAccount(this.adAccountId);

    const objectStorySpec: any = {
      page_id: config.pageId,
      link_data: {
        message: config.body,
        link: config.linkUrl || '',
        name: config.title,
        call_to_action: {
          type: config.callToAction.type,
        },
      },
    };

    // Add image if provided
    if (config.imageHash) {
      objectStorySpec.link_data.image_hash = config.imageHash;
    }

    // Add call to action value
    if (config.callToAction.value) {
      objectStorySpec.link_data.call_to_action.value = config.callToAction.value;
    }

    const params: any = {
      [AdCreative.Fields.name]: config.name,
      [AdCreative.Fields.object_story_spec]: objectStorySpec,
    };

    return await account.createAdCreative([], params);
  }

  /**
   * Create ad
   */
  private async createAd(adSetId: string, creativeId: string, config: AdConfig): Promise<any> {
    const AdAccount = this.api.AdAccount;
    const Ad = this.api.Ad;

    const account = new AdAccount(this.adAccountId);

    const params: any = {
      [Ad.Fields.name]: config.name,
      [Ad.Fields.adset_id]: adSetId,
      [Ad.Fields.creative]: { creative_id: creativeId },
      [Ad.Fields.status]: config.status,
    };

    return await account.createAd([], params);
  }

  /**
   * Upload image to Facebook
   */
  private async uploadImage(imageUrl: string): Promise<string> {
    const AdAccount = this.api.AdAccount;
    const AdImage = this.api.AdImage;

    const account = new AdAccount(this.adAccountId);

    const image = await account.createAdImage([], {
      [AdImage.Fields.url]: imageUrl,
    });

    return image.hash;
  }

  /**
   * Create lead generation form
   */
  private async createLeadForm(pageId: string, config: LeadFormConfig): Promise<any> {
    const Page = this.api.Page;
    const LeadgenForm = this.api.LeadgenForm;

    const page = new Page(pageId);

    const questions = config.questions.map(q => {
      if (q.type === 'CUSTOM') {
        return {
          type: q.type,
          key: q.key,
          label: q.label,
        };
      }
      return { type: q.type };
    });

    const params: any = {
      [LeadgenForm.Fields.name]: config.name,
      [LeadgenForm.Fields.privacy_policy_url]: config.privacyPolicyUrl,
      [LeadgenForm.Fields.questions]: questions,
    };

    if (config.followUpActionUrl) {
      params[LeadgenForm.Fields.follow_up_action_url] = config.followUpActionUrl;
    }

    if (config.contextCard) {
      params.context_card = config.contextCard;
    }

    if (config.thankYouPage) {
      params.thank_you_page = config.thankYouPage;
    }

    return await page.createLeadgenForm([], params);
  }

  /**
   * Get campaign insights
   */
  async getCampaignInsights(campaignId: string): Promise<any> {
    const Campaign = this.api.Campaign;
    const campaign = new Campaign(campaignId);

    const params = {
      fields: [
        'impressions',
        'clicks',
        'spend',
        'reach',
        'actions',
        'cost_per_action_type',
      ],
      time_range: {
        since: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        until: new Date().toISOString().split('T')[0],
      },
    };

    return await campaign.getInsights([], params);
  }
}
