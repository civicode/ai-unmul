const https = require('https');

https.get('https://animata.design/docs/text', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const matches = data.match(/href="\/docs\/text\/[^"]+"/g);
    console.log(matches ? [...new Set(matches)] : 'No matches found');
  });
}).on('error', err => console.error(err));

