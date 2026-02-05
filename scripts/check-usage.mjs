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

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    console.error('❌ Failed to parse token response:', text);
    process.exit(1);
  }
  
  if (!data.access_token) {
    console.error('❌ Failed to get token:', data);
    process.exit(1);
  }
  
  return data.access_token;
}

async function checkUsage() {
  console.log('📊 Checking X API Usage...\n');
  
  const token = await getAppOnlyToken(creds.oauth2ClientId, creds.oauth2ClientSecret);
  
  try {
    const res = await fetch('https://api.twitter.com/2/usage/tweets', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const data = await res.json();
    
    if (data.error) {
      console.error('❌ API Error:', data);
      process.exit(1);
    }
    
    console.log(JSON.stringify(data, null, 2));
    
  } catch (err) {
    console.error('❌ Error fetching usage:', err.message);
    process.exit(1);
  }
}

checkUsage();
