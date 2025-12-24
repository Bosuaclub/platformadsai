import * as dotenv from 'dotenv';
import { FacebookAdsClient } from './facebook-ads-client';
import {
  CampaignConfig,
  AdSetConfig,
  AdCreativeConfig,
  AdConfig,
  LeadFormConfig,
} from './types';

// Load environment variables
dotenv.config();

/**
 * Example: Create a messaging ad campaign with lead generation
 */
async function createMessagingLeadCampaign() {
  // Validate environment variables
  const accessToken = process.env.FACEBOOK_ACCESS_TOKEN;
  const adAccountId = process.env.FACEBOOK_AD_ACCOUNT_ID;
  const pageId = process.env.FACEBOOK_PAGE_ID;

  if (!accessToken || !adAccountId || !pageId) {
    throw new Error('Missing required environment variables. Check your .env file.');
  }

  // Initialize client
  const client = new FacebookAdsClient(accessToken, adAccountId);

  // Campaign configuration
  const campaignConfig: CampaignConfig = {
    name: 'Chiến Dịch Lead Generation - Messenger',
    objective: 'MESSAGES', // Use MESSAGES for messaging objective
    status: 'PAUSED', // Start as paused for review
    specialAdCategories: [], // Add if needed: ['HOUSING', 'EMPLOYMENT', 'CREDIT']
  };

  // Ad Set configuration
  const adSetConfig: AdSetConfig = {
    name: 'Ad Set - Target VN - Lead Gen',
    optimizationGoal: 'CONVERSATIONS', // For messaging campaigns
    billingEvent: 'IMPRESSIONS',
    dailyBudget: 100000, // 100,000 VND (in cents: 10,000,000)
    targeting: {
      geoLocations: {
        countries: ['VN'], // Vietnam
      },
      ageMin: 25,
      ageMax: 55,
      genders: [0], // 0: All, 1: Male, 2: Female
      publisherPlatforms: ['facebook', 'messenger', 'instagram'],
      devicePlatforms: ['mobile', 'desktop'],
    },
    destinationType: 'MESSENGER', // Direct to Messenger
  };

  // Ad Creative configuration
  const adCreativeConfig: AdCreativeConfig = {
    name: 'Creative - Lead Gen Messenger',
    title: 'Nhận Tư Vấn Miễn Phí Ngay!',
    body: 'Bạn đang tìm kiếm giải pháp cho doanh nghiệp? Nhắn tin cho chúng tôi để được tư vấn miễn phí và nhận ưu đãi đặc biệt!',
    callToAction: {
      type: 'SEND_MESSAGE', // For messaging campaigns
    },
    pageId: pageId,
    // Optional: Add image URL
    // imageUrl: 'https://example.com/image.jpg',
  };

  // Ad configuration
  const adConfig: AdConfig = {
    name: 'Ad - Lead Gen Messenger',
    status: 'PAUSED', // Start as paused
  };

  // Optional: Lead form configuration (if using LEAD_GENERATION objective)
  const leadFormConfig: LeadFormConfig = {
    name: 'Lead Form - Đăng Ký Tư Vấn',
    privacyPolicyUrl: 'https://example.com/privacy-policy',
    questions: [
      { type: 'FULL_NAME' },
      { type: 'EMAIL' },
      { type: 'PHONE' },
      {
        type: 'CUSTOM',
        key: 'company_name',
        label: 'Tên công ty của bạn?',
      },
    ],
    contextCard: {
      title: 'Tư Vấn Miễn Phí',
      content: 'Chúng tôi sẽ liên hệ với bạn trong vòng 24 giờ để tư vấn giải pháp phù hợp nhất.',
      buttonText: 'Tiếp tục',
    },
    thankYouPage: {
      title: 'Cảm ơn bạn!',
      body: 'Chúng tôi đã nhận được thông tin. Đội ngũ tư vấn sẽ liên hệ với bạn sớm nhất.',
    },
  };

  try {
    console.log('🚀 Starting campaign creation...\n');

    const result = await client.createMessagingCampaign(
      campaignConfig,
      adSetConfig,
      adCreativeConfig,
      adConfig
      // Note: leadFormConfig is commented out because MESSAGES objective doesn't use lead forms
      // Use leadFormConfig only with LEAD_GENERATION objective
    );

    console.log('\n✅ Campaign created successfully!\n');
    console.log('📊 Campaign Details:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Campaign ID:    ${result.campaignId}`);
    console.log(`Ad Set ID:      ${result.adSetId}`);
    console.log(`Ad Creative ID: ${result.adCreativeId}`);
    console.log(`Ad ID:          ${result.adId}`);
    if (result.leadFormId) {
      console.log(`Lead Form ID:   ${result.leadFormId}`);
    }
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    console.log('⚠️  Note: Campaign and ads are set to PAUSED status.');
    console.log('   Review them in Facebook Ads Manager before activating.\n');

    return result;
  } catch (error: any) {
    console.error('❌ Failed to create campaign:', error.message);
    if (error.response) {
      console.error('Error details:', JSON.stringify(error.response, null, 2));
    }
    throw error;
  }
}

/**
 * Create a lead generation campaign (alternative)
 */
async function createLeadGenerationCampaign() {
  const accessToken = process.env.FACEBOOK_ACCESS_TOKEN;
  const adAccountId = process.env.FACEBOOK_AD_ACCOUNT_ID;
  const pageId = process.env.FACEBOOK_PAGE_ID;

  if (!accessToken || !adAccountId || !pageId) {
    throw new Error('Missing required environment variables. Check your .env file.');
  }

  const client = new FacebookAdsClient(accessToken, adAccountId);

  // Campaign with LEAD_GENERATION objective
  const campaignConfig: CampaignConfig = {
    name: 'Chiến Dịch Lead Generation - Form',
    objective: 'LEAD_GENERATION',
    status: 'PAUSED',
  };

  const adSetConfig: AdSetConfig = {
    name: 'Ad Set - VN - Lead Form',
    optimizationGoal: 'LEAD_GENERATION',
    billingEvent: 'IMPRESSIONS',
    dailyBudget: 100000,
    targeting: {
      geoLocations: {
        countries: ['VN'],
      },
      ageMin: 25,
      ageMax: 55,
      publisherPlatforms: ['facebook', 'instagram'],
    },
    destinationType: 'ON_AD', // Lead form on ad
  };

  const adCreativeConfig: AdCreativeConfig = {
    name: 'Creative - Lead Form',
    title: 'Đăng Ký Nhận Tư Vấn Miễn Phí',
    body: 'Điền form ngay để nhận tư vấn từ chuyên gia và ưu đãi đặc biệt!',
    callToAction: {
      type: 'APPLY_NOW',
    },
    linkUrl: 'https://example.com',
    pageId: pageId,
  };

  const adConfig: AdConfig = {
    name: 'Ad - Lead Form',
    status: 'PAUSED',
  };

  const leadFormConfig: LeadFormConfig = {
    name: 'Form Đăng Ký Tư Vấn',
    privacyPolicyUrl: 'https://example.com/privacy-policy',
    questions: [
      { type: 'FULL_NAME' },
      { type: 'EMAIL' },
      { type: 'PHONE' },
    ],
    contextCard: {
      title: 'Nhận Tư Vấn Miễn Phí',
      content: 'Hoàn tất form để nhận tư vấn từ chuyên gia',
      buttonText: 'Tiếp tục',
    },
    thankYouPage: {
      title: 'Cảm ơn!',
      body: 'Chúng tôi sẽ liên hệ sớm nhất.',
    },
  };

  try {
    console.log('🚀 Starting lead generation campaign creation...\n');

    const result = await client.createMessagingCampaign(
      campaignConfig,
      adSetConfig,
      adCreativeConfig,
      adConfig,
      leadFormConfig // Include lead form for LEAD_GENERATION objective
    );

    console.log('\n✅ Lead generation campaign created successfully!\n');
    console.log('📊 Campaign Details:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`Campaign ID:    ${result.campaignId}`);
    console.log(`Ad Set ID:      ${result.adSetId}`);
    console.log(`Ad Creative ID: ${result.adCreativeId}`);
    console.log(`Ad ID:          ${result.adId}`);
    console.log(`Lead Form ID:   ${result.leadFormId}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    return result;
  } catch (error: any) {
    console.error('❌ Failed to create campaign:', error.message);
    throw error;
  }
}

// Main execution
if (require.main === module) {
  const args = process.argv.slice(2);
  const campaignType = args[0] || 'messaging';

  if (campaignType === 'lead-form') {
    createLeadGenerationCampaign()
      .then(() => process.exit(0))
      .catch(error => {
        console.error(error);
        process.exit(1);
      });
  } else {
    createMessagingLeadCampaign()
      .then(() => process.exit(0))
      .catch(error => {
        console.error(error);
        process.exit(1);
      });
  }
}

export { createMessagingLeadCampaign, createLeadGenerationCampaign };
