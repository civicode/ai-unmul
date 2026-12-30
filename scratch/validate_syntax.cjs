const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('go-app/templates/pages/profil_tentang.html', 'utf8');
const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let count = 0;

while ((match = scriptRegex.exec(html)) !== null) {
    count++;
    const code = match[1];
    try {
        new vm.Script(code);
        console.log(`Script ${count}: Valid syntax`);
    } catch (e) {
        console.error(`Script ${count} syntax error:`, e.message);
        process.exit(1);
    }
}
console.log(`All ${count} scripts are valid.`);

