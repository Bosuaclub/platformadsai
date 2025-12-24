/**
 * Simple example: Create a messaging campaign for lead generation
 *
 * This example shows how to create a basic Facebook Messenger campaign
 * that directs users to chat with your business for lead generation.
 */

import * as dotenv from 'dotenv';
import { FacebookAdsClient } from '../src/facebook-ads-client';
import type {
  CampaignConfig,
  AdSetConfig,
  AdCreativeConfig,
  AdConfig,
} from '../src/types';

dotenv.config();

async function main() {
  // Initialize the client
  const client = new FacebookAdsClient(
    process.env.FACEBOOK_ACCESS_TOKEN!,
    process.env.FACEBOOK_AD_ACCOUNT_ID!
  );

  // 1. Campaign: Define the overall objective
  const campaign: CampaignConfig = {
    name: 'Messenger Lead Gen - Simple',
    objective: 'MESSAGES',
    status: 'PAUSED',
  };

  // 2. Ad Set: Define targeting and budget
  const adSet: AdSetConfig = {
    name: 'Vietnam - Age 25-45',
    optimizationGoal: 'CONVERSATIONS',
    billingEvent: 'IMPRESSIONS',
    dailyBudget: 50000, // 50k VND/day
    targeting: {
      geoLocations: {
        countries: ['VN'],
      },
      ageMin: 25,
      ageMax: 45,
      publisherPlatforms: ['facebook', 'messenger'],
    },
    destinationType: 'MESSENGER',
  };

  // 3. Creative: Define what users see
  const creative: AdCreativeConfig = {
    name: 'Messenger Ad Creative',
    title: 'Chat with us!',
    body: 'Get expert advice now. Send us a message!',
    callToAction: {
      type: 'SEND_MESSAGE',
    },
    pageId: process.env.FACEBOOK_PAGE_ID!,
  };

  // 4. Ad: Combine everything
  const ad: AdConfig = {
    name: 'Messenger Ad',
    status: 'PAUSED',
  };

  // Create the campaign
  const result = await client.createMessagingCampaign(
    campaign,
    adSet,
    creative,
    ad
  );

  console.log('Success!', result);
}

main().catch(console.error);
