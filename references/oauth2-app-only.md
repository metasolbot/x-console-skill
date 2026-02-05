# OAuth 2.0 App-Only Authentication

Use OAuth 2.0 App-Only auth for accessing X API endpoints that don't require user context, such as:
- `/2/usage/tweets` (check tweet posting usage)
- `/2/tweets/search/recent` (search without user context)
- Compliance APIs
- Administrative endpoints

## Getting OAuth 2.0 Credentials

1. Go to **https://console.x.com/apps**
2. Select or create an app
3. Navigate to **Settings** → **Authentication settings**
4. Under "OAuth 2.0 settings", enable **Client Credentials Flow**
5. Generate or copy:
   - **Client ID**
   - **Client Secret**

Store these securely. Treat Client Secret like an API key — never expose it.

## Getting a Bearer Token

Use Client ID and Client Secret to request an OAuth 2.0 Bearer token:

```bash
CLIENT_ID="your_client_id"
CLIENT_SECRET="your_client_secret"

# Base64 encode credentials
CREDENTIALS=$(echo -n "${CLIENT_ID}:${CLIENT_SECRET}" | base64)

# Request Bearer token
TOKEN=$(curl -X POST https://api.twitter.com/2/oauth2/token \
  -H "Authorization: Basic ${CREDENTIALS}" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials" \
  | jq -r '.access_token')

echo $TOKEN
```

The token expires in 2 hours. Cache it and refresh when needed.

## Using the Bearer Token

Once you have a Bearer token, include it in API requests:

```bash
curl -X GET https://api.twitter.com/2/usage/tweets \
  -H "Authorization: Bearer ${TOKEN}"
```

## Example: Check Tweet Usage

```bash
#!/bin/bash
CLIENT_ID="your_client_id"
CLIENT_SECRET="your_client_secret"

# Get token
CREDENTIALS=$(echo -n "${CLIENT_ID}:${CLIENT_SECRET}" | base64)
RESPONSE=$(curl -s -X POST https://api.twitter.com/2/oauth2/token \
  -H "Authorization: Basic ${CREDENTIALS}" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "grant_type=client_credentials")

TOKEN=$(echo $RESPONSE | jq -r '.access_token')

# Check usage
curl -s -X GET https://api.twitter.com/2/usage/tweets \
  -H "Authorization: Bearer ${TOKEN}" | jq
```

## Tokens in Credentials File

Your OAuth 2.0 credentials are in `~/.credentials/x-api-v2.json`:

```json
{
  "oauth2ClientId": "...",
  "oauth2ClientSecret": "..."
}
```

Use these to generate Bearer tokens as needed.

## Scopes & Permissions

OAuth 2.0 App-Only uses scopes defined in your app settings:

- `tweet.read` — Read tweets and timeline data
- `users.read` — Read user profile data
- `follows.read` — Read follower/following data
- `tweet.write` — Post tweets
- `tweet.moderate.write` — Delete/hide tweets
- etc.

Check your app's **API Permissions** at https://console.x.com/apps to see which scopes are enabled.

## Token Refresh

Bearer tokens expire in 2 hours. If you get a 401 Unauthorized error, the token has expired. Request a new one using the same Client Credentials flow.

No refresh tokens with App-Only auth — always get a fresh token.
