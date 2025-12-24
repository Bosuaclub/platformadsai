# Platform Ads AI - Facebook Ads Campaign Tool

Công cụ tạo chiến dịch quảng cáo Facebook tự động với mục tiêu **Lead Generation** và **Messaging**.

A tool for automating Facebook ad campaigns with **Lead Generation** and **Messaging** objectives.

## ✨ Tính năng / Features

- 📱 **Chiến dịch Tin nhắn (Messaging)**: Tạo quảng cáo hướng người dùng nhắn tin qua Messenger/Instagram
- 📋 **Chiến dịch Lead Form**: Thu thập thông tin khách hàng tiềm năng qua form tích hợp
- 🎯 **Targeting linh hoạt**: Cấu hình chi tiết đối tượng mục tiêu
- 🤖 **Tự động hóa hoàn toàn**: Tạo Campaign, Ad Set, Creative, và Ad chỉ với một lệnh
- 📊 **Facebook Business SDK**: Sử dụng SDK chính thức từ Facebook

## 📋 Yêu cầu / Requirements

- Node.js >= 16.x
- TypeScript
- Facebook Business Account
- Facebook Ad Account
- Facebook Page
- Facebook Access Token với quyền: `ads_management`, `pages_read_engagement`, `leads_retrieval`

## 🚀 Cài đặt / Installation

### 1. Clone repository

```bash
git clone <repository-url>
cd platformadsai
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Cấu hình môi trường

Tạo file `.env` từ template:

```bash
cp .env.example .env
```

Cập nhật thông tin trong file `.env`:

```env
FACEBOOK_ACCESS_TOKEN=your_access_token_here
FACEBOOK_APP_ID=your_app_id_here
FACEBOOK_APP_SECRET=your_app_secret_here
FACEBOOK_AD_ACCOUNT_ID=act_your_ad_account_id_here
FACEBOOK_PAGE_ID=your_page_id_here
```

### 4. Build project

```bash
npm run build
```

## 🎯 Cách sử dụng / Usage

### Tạo chiến dịch Messaging (Tin nhắn)

Chiến dịch này hướng người dùng nhắn tin trực tiếp qua Messenger/Instagram để tư vấn:

```bash
npm run create-campaign
# hoặc
npm run create-campaign messaging
```

### Tạo chiến dịch Lead Form

Chiến dịch này sử dụng form tích hợp để thu thập thông tin khách hàng:

```bash
npm run create-campaign lead-form
```

### Sử dụng trong code

```typescript
import { FacebookAdsClient, createMessagingLeadCampaign } from './src';

// Tạo chiến dịch messaging
const result = await createMessagingLeadCampaign();
console.log('Campaign ID:', result.campaignId);
```

## 📁 Cấu trúc dự án / Project Structure

```
platformadsai/
├── src/
│   ├── types.ts                 # TypeScript type definitions
│   ├── facebook-ads-client.ts   # Facebook Ads API client
│   ├── create-campaign.ts       # Campaign creation scripts
│   └── index.ts                 # Main entry point
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
├── package.json                 # NPM dependencies
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Documentation
```

## 🔧 Cấu hình chiến dịch / Campaign Configuration

### Messaging Campaign (Chiến dịch Tin nhắn)

```typescript
const campaignConfig: CampaignConfig = {
  name: 'Chiến Dịch Lead Generation - Messenger',
  objective: 'MESSAGES', // Mục tiêu tin nhắn
  status: 'PAUSED',
};

const adSetConfig: AdSetConfig = {
  name: 'Ad Set - Target VN - Lead Gen',
  optimizationGoal: 'CONVERSATIONS', // Tối ưu hội thoại
  billingEvent: 'IMPRESSIONS',
  dailyBudget: 100000, // 100k VND = 10,000,000 (in cents)
  targeting: {
    geoLocations: { countries: ['VN'] },
    ageMin: 25,
    ageMax: 55,
  },
  destinationType: 'MESSENGER', // Hướng đến Messenger
};
```

### Lead Form Campaign (Chiến dịch Form)

```typescript
const campaignConfig: CampaignConfig = {
  name: 'Chiến Dịch Lead Generation - Form',
  objective: 'LEAD_GENERATION', // Mục tiêu thu thập lead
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
};
```

## 📊 Targeting Options

### Địa lý (Geographic)

```typescript
geoLocations: {
  countries: ['VN'],              // Quốc gia
  cities: [{ key: '1580745' }],   // Thành phố (VD: TP.HCM)
  regions: [{ key: '1574' }],     // Vùng
}
```

### Nhân khẩu (Demographics)

```typescript
ageMin: 25,           // Tuổi tối thiểu
ageMax: 55,           // Tuổi tối đa
genders: [0],         // 0: Tất cả, 1: Nam, 2: Nữ
locales: ['vi_VN'],   // Ngôn ngữ
```

### Sở thích & Hành vi (Interests & Behaviors)

```typescript
interests: [
  { id: '6003139266461', name: 'Marketing' },
  { id: '6003107902433', name: 'Business' },
],
behaviors: [
  { id: '6002714895372', name: 'Small business owners' },
],
```

## 🎨 Ad Creative Types

### Call to Action Types

- `SEND_MESSAGE`: Gửi tin nhắn (cho Messaging)
- `APPLY_NOW`: Đăng ký ngay (cho Lead Form)
- `LEARN_MORE`: Tìm hiểu thêm
- `CONTACT_US`: Liên hệ
- `GET_QUOTE`: Nhận báo giá

## 📈 Lấy insights chiến dịch / Get Campaign Insights

```typescript
const client = new FacebookAdsClient(accessToken, adAccountId);
const insights = await client.getCampaignInsights(campaignId);
console.log('Impressions:', insights.impressions);
console.log('Clicks:', insights.clicks);
console.log('Spend:', insights.spend);
```

## 🔑 Lấy Facebook Access Token

### Cách 1: Facebook Graph API Explorer

1. Truy cập: https://developers.facebook.com/tools/explorer/
2. Chọn App của bạn
3. Chọn quyền: `ads_management`, `pages_read_engagement`, `leads_retrieval`
4. Click "Generate Access Token"
5. Extend token để có User Access Token dài hạn

### Cách 2: Sử dụng Facebook Business SDK

```typescript
// Generate long-lived token
const extendedToken = await api.extendAccessToken(
  shortLivedToken,
  appId,
  appSecret
);
```

## ⚠️ Lưu ý quan trọng / Important Notes

1. **Review trước khi activate**: Tất cả campaign và ads được tạo ở trạng thái `PAUSED`. Hãy review trong Facebook Ads Manager trước khi activate.

2. **Budget**: Đơn vị là VND cents (1 VND = 100 cents). VD: 100,000 VND = 10,000,000 cents.

3. **Special Ad Categories**: Nếu quảng cáo về nhà đất, tuyển dụng, tín dụng, cần khai báo:
   ```typescript
   specialAdCategories: ['HOUSING', 'EMPLOYMENT', 'CREDIT']
   ```

4. **Compliance**: Đảm bảo tuân thủ chính sách quảng cáo Facebook và có Privacy Policy hợp lệ.

5. **Rate Limits**: Facebook có giới hạn API calls. Implement retry logic nếu cần.

## 🐛 Xử lý lỗi / Error Handling

```typescript
try {
  const result = await client.createMessagingCampaign(...);
} catch (error) {
  if (error.response) {
    console.error('API Error:', error.response);
    // Handle specific error codes
    if (error.response.error.code === 190) {
      // Invalid access token
    }
  }
}
```

## 📚 Tài liệu tham khảo / Documentation

- [Facebook Marketing API](https://developers.facebook.com/docs/marketing-apis)
- [Facebook Business SDK for Node.js](https://github.com/facebook/facebook-nodejs-business-sdk)
- [Facebook Ads Guide](https://www.facebook.com/business/ads-guide)
- [Lead Ads](https://developers.facebook.com/docs/marketing-api/guides/lead-ads)

## 🤝 Đóng góp / Contributing

Mọi đóng góp đều được chào đón! Hãy tạo Pull Request hoặc Issues.

## 📝 License

MIT License

## 🔗 Liên hệ / Contact

- GitHub Issues: [Create an issue](https://github.com/yourusername/platformadsai/issues)
- Email: your.email@example.com

---

**Lưu ý**: Tool này chỉ dùng cho mục đích hợp pháp và tuân thủ chính sách của Facebook.

**Note**: This tool is for legitimate use only and must comply with Facebook's policies.
