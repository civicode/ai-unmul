const https = require('https');
const fs = require('fs');

https.get('https://animata.design/docs/text/kinetic-center-build', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('scratch/kinetic_center_build_page.html', data);
    console.log('Saved page, length:', data.length);
  });
}).on('error', err => console.error(err));

