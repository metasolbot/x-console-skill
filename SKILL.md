---
name: x-console
description: Manage X API console, check credits, usage, and billing. Use when: (1) Checking API credit balance or usage stats, (2) Managing API apps and keys, (3) Viewing billing history or purchasing credits, (4) Monitoring API rate limits, (5) Configuring OAuth credentials, (6) Checking API status and availability.
---

# X Console Skill

Manage your X API account, credits, usage, and billing via the X Developer Console.

## Quick Links

**Console & Management:**
- **Developer Console**: https://console.x.com (manage apps, view usage, purchase credits)
- **API Status**: https://api.twitter.com/status (check X API availability)
- **API Docs**: https://docs.x.com (reference documentation)

**Account Operations:**
- **Billing & Credits**: https://console.x.com/billing (check balance, purchase credits)
- **Apps & Projects**: https://console.x.com/apps (manage API keys and OAuth apps)
- **API Keys**: https://console.x.com/keys (view/regenerate consumer/access tokens)

## Workflow

### Check Credits & Usage

1. Open **https://console.x.com/billing**
2. View current credit balance
3. Check usage by endpoint/month
4. See available pricing tiers

**API Alternative:** Use `/2/usage/tweets` endpoint with OAuth 2.0 Bearer token. Requires App-Only authentication:
```bash
curl -X GET https://api.twitter.com/2/usage/tweets \
  -H "Authorization: Bearer <app-only-bearer-token>"
```

See `references/oauth2-app-only.md` for token generation.

### Manage API Apps

1. Go to **https://console.x.com/apps**
2. Create new app or select existing
3. Configure API permissions (read, write, DMs)
4. Generate/regenerate keys

**Key Types:**
- **API Key & Secret**: OAuth 1.0a Consumer Credentials (for User Context)
- **Bearer Token**: OAuth 2.0 App-Only (for read-only, no user context needed)
- **Access Token & Secret**: OAuth 1.0a User Credentials (for authenticated user requests)

### Purchase Credits

1. Navigate to **https://console.x.com/billing**
2. Click "Purchase Credits"
3. Select credit package
4. Complete payment
5. Credits appear immediately in account

**Pricing:** Pay-per-usage (no monthly subscriptions). Rates vary by endpoint.

## OAuth 2.0 Setup (App-Only Authentication)

For accessing usage endpoints and other app-level operations, you'll need OAuth 2.0 App-Only credentials:

1. Create an app at **https://console.x.com/apps/create**
2. In app settings, generate OAuth 2.0 credentials
3. You'll get:
   - **Client ID**
   - **Client Secret**

See `references/oauth2-app-only.md` for token generation and usage.

## Credentials Reference

Your X API v2 credentials are stored at `~/.credentials/x-api-v2.json`:

```json
{
  "consumerKey": "...",           // OAuth 1.0a
  "consumerSecret": "...",        // OAuth 1.0a
  "accessToken": "...",           // OAuth 1.0a (user context)
  "accessTokenSecret": "...",     // OAuth 1.0a (user context)
  "oauth2ClientId": "...",        // OAuth 2.0 (app-only)
  "oauth2ClientSecret": "...",    // OAuth 2.0 (app-only)
  "tier": "free|paid",            // Account tier
  "limits": "500 posts/month",    // Current limits
}
```

## Checking API Status

Real-time status: **https://api.twitter.com/status**

Shows:
- Active incidents
- Maintenance windows
- Affected endpoints
- Historical status

## Tools & Scripts

See `scripts/` for automation:
- Check current usage (OAuth 2.0 app-only)
- Monitor credit balance
- Verify endpoint availability
- Rate limit management

## Next Steps

**First time?** Start at https://console.x.com to explore your dashboard.

**Need higher limits?** Check current tier and upgrade via billing page.

**Running low on credits?** Purchase more at https://console.x.com/billing.

**API issues?** Check https://api.twitter.com/status for incidents.
