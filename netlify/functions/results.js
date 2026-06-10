const https = require('https');

const API_KEY = '0946a8adb8984ec0941f3ae4406e204a';
const API_URL = 'https://api.football-data.org/v4/competitions/WC/matches';

exports.handler = async () => {
  return new Promise((resolve) => {
    const req = https.get(API_URL, {
      headers: { 'X-Auth-Token': API_KEY }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          },
          body
        });
      });
    });
    req.on('error', (err) => {
      resolve({
        statusCode: 500,
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: err.message })
      });
    });
  });
};
