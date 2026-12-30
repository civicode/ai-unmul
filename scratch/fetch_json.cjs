const https = require('https');

https.get('https://animata.design/r/text/kinetic-center-build.json', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
        const json = JSON.parse(data);
        console.log('JSON structure:', Object.keys(json));
        if (json.files && json.files[0]) {
            console.log('File name:', json.files[0].name);
            console.log('File content:\n', json.files[0].content);
        } else {
            console.log('Full JSON:\n', data.slice(0, 1500));
        }
    } catch (e) {
        console.error('Parse error, raw data:\n', data.slice(0, 1000));
    }
  });
}).on('error', err => console.error(err));

