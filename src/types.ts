/**
 * Facebook Ads Campaign Types
 */

export interface CampaignConfig {
  name: string;
  objective: 'MESSAGES' | 'LEAD_GENERATION';
  status: 'ACTIVE' | 'PAUSED';
  specialAdCategories?: string[];
}

export interface AdSetConfig {
  name: string;
  optimizationGoal: 'LEAD_GENERATION' | 'CONVERSATIONS';
  billingEvent: 'IMPRESSIONS' | 'LINK_CLICKS';
  bidAmount?: number;
  dailyBudget: number;
  lifetimeBudget?: number;
  startTime?: Date;
  endTime?: Date;
  targeting: TargetingConfig;
  destinationType?: 'MESSENGER' | 'INSTAGRAM_DIRECT' | 'ON_AD' | 'ON_POST' | 'WEBSITE';
}

export interface TargetingConfig {
  geoLocations: {
    countries?: string[];
    cities?: Array<{ key: string }>;
    regions?: Array<{ key: string }>;
  };
  ageMin?: number;
  ageMax?: number;
  genders?: number[];
  locales?: string[];
  interests?: Array<{ id: string; name: string }>;
  behaviors?: Array<{ id: string; name: string }>;
  flexibleSpec?: any[];
  devicePlatforms?: string[];
  publisherPlatforms?: string[];
}

export interface AdCreativeConfig {
  name: string;
  title: string;
  body: string;
  imageUrl?: string;
  imageHash?: string;
  callToAction: {
    type: 'LEARN_MORE' | 'SEND_MESSAGE' | 'APPLY_NOW' | 'CONTACT_US' | 'GET_QUOTE';
    value?: {
      link?: string;
      leadGenFormId?: string;
    };
  };
  linkUrl?: string;
  pageId: string;
}

export interface AdConfig {
  name: string;
  status: 'ACTIVE' | 'PAUSED';
}

export interface LeadFormConfig {
  name: string;
  privacyPolicyUrl: string;
  followUpActionUrl?: string;
  questions: Array<{
    type: 'FULL_NAME' | 'EMAIL' | 'PHONE' | 'CUSTOM';
    key?: string;
    label?: string;
  }>;
  contextCard?: {
    title: string;
    content: string;
    buttonText: string;
  };
  thankYouPage?: {
    title: string;
    body: string;
  };
}

export interface CampaignResult {
  campaignId: string;
  adSetId: string;
  adCreativeId: string;
  adId: string;
  leadFormId?: string;
  success: boolean;
  errors?: string[];
}
