# Quick Start Guide - Hướng dẫn nhanh

## Bắt đầu trong 5 phút / Get Started in 5 Minutes

### Bước 1: Cài đặt / Step 1: Installation

```bash
# Clone repository
git clone <repo-url>
cd platformadsai

# Install dependencies
npm install
```

### Bước 2: Cấu hình / Step 2: Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your credentials
nano .env
```

Điền các thông tin sau / Fill in the following:

```env
FACEBOOK_ACCESS_TOKEN=EAAxxxxxxxxxxxxx
FACEBOOK_AD_ACCOUNT_ID=act_123456789
FACEBOOK_PAGE_ID=987654321
```

### Bước 3: Chạy / Step 3: Run

```bash
# Build the project
npm run build

# Create a messaging campaign
npm run create-campaign

# Or create a lead form campaign
npm run create-campaign lead-form
```

## Lấy Facebook Credentials

### Access Token

1. Vào: https://developers.facebook.com/tools/explorer/
2. Chọn app của bạn
3. Chọn quyền:
   - `ads_management`
   - `pages_read_engagement`
   - `leads_retrieval`
4. Click "Generate Access Token"
5. Sao chép token vào `.env`

### Ad Account ID

1. Vào: https://business.facebook.com/settings/ad-accounts
2. Chọn Ad Account
3. Xem "Ad Account ID" (dạng `act_123456789`)
4. Sao chép vào `.env`

### Page ID

1. Vào trang Facebook của bạn
2. Click "About"
3. Scroll xuống "Page ID"
4. Hoặc xem trong URL: `facebook.com/pg/YOUR_PAGE_NAME/`
5. Sao chép vào `.env`

## Ví dụ cơ bản / Basic Example

```typescript
import { FacebookAdsClient } from './src';

const client = new FacebookAdsClient(
  'YOUR_ACCESS_TOKEN',
  'act_YOUR_AD_ACCOUNT'
);

const result = await client.createMessagingCampaign(
  { name: 'My Campaign', objective: 'MESSAGES', status: 'PAUSED' },
  {
    name: 'My AdSet',
    optimizationGoal: 'CONVERSATIONS',
    billingEvent: 'IMPRESSIONS',
    dailyBudget: 100000,
    targeting: { geoLocations: { countries: ['VN'] } },
    destinationType: 'MESSENGER'
  },
  {
    name: 'My Creative',
    title: 'Chat now!',
    body: 'Message us for more info',
    callToAction: { type: 'SEND_MESSAGE' },
    pageId: 'YOUR_PAGE_ID'
  },
  { name: 'My Ad', status: 'PAUSED' }
);

console.log('Campaign ID:', result.campaignId);
```

## Kiểm tra kết quả / Check Results

1. Vào Facebook Ads Manager: https://business.facebook.com/adsmanager
2. Tìm campaign vừa tạo
3. Review và activate khi sẵn sàng

## Troubleshooting

### Error: Invalid Access Token
- Token đã hết hạn → Tạo token mới
- Token thiếu quyền → Thêm các quyền cần thiết

### Error: Invalid Ad Account ID
- Kiểm tra format: phải có tiền tố `act_`
- Đảm bảo bạn có quyền truy cập ad account

### Error: Budget too low
- Facebook yêu cầu budget tối thiểu
- Tăng `dailyBudget` lên ít nhất 20,000 VND

## Tiếp theo / Next Steps

1. Đọc [README.md](./README.md) để hiểu chi tiết
2. Xem [examples/](./examples/) cho các ví dụ nâng cao
3. Tùy chỉnh targeting trong [src/create-campaign.ts](./src/create-campaign.ts)

## Support

- Tạo Issue: [GitHub Issues](https://github.com/yourrepo/issues)
- Documentation: [Facebook Marketing API](https://developers.facebook.com/docs/marketing-apis)
