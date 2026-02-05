#!/usr/bin/env node
import fs from 'fs';

const creds = JSON.parse(fs.readFileSync(process.env.HOME + '/.credentials/x-api-v2.json', 'utf8'));

async function getAppOnlyToken(clientId, clientSecret) {
  const authString = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  
  const res = await fetch('https://api.twitter.com/2/oauth2/token', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${authString}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  const data = await res.json();
  
  if (!data.access_token) {
    console.error('❌ Failed to get token:', data);
    process.exit(1);
  }
  
  return data.access_token;
}

async function checkAccount() {
  console.log('👤 X Account Information\n');
  
  const creds = JSON.parse(fs.readFileSync(process.env.HOME + '/.credentials/x-api-v2.json', 'utf8'));
  
  const info = {
    'App': creds.appId || 'N/A',
    'Account ID': creds.accountId || 'N/A',
    'Username': creds.username,
    'Tier': creds.tier,
    'Permissions': creds.permissions || 'N/A',
    'Limits': creds.limits || 'N/A',
    'Extracted': creds.extracted || 'N/A'
  };
  
  console.log(JSON.stringify(info, null, 2));
  
  console.log('\n🔗 Quick Links:');
  console.log('  Dashboard: https://console.x.com');
  console.log('  Billing: https://console.x.com/billing');
  console.log('  Apps: https://console.x.com/apps');
  console.log('  API Status: https://api.twitter.com/status');
}

checkAccount();
