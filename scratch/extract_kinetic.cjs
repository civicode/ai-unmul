const fs = require('fs');
const html = fs.readFileSync('scratch/kinetic_center_build_page.html', 'utf8');

// Find code block or react component definition
const codeMatch = html.match(/```tsx([\s\S]*?)```/) || html.match(/<pre[^>]*>([\s\S]*?)<\/pre>/);
if (codeMatch) {
    console.log('Found code block:');
    console.log(codeMatch[0].slice(0, 1500));
} else {
    // Search for kinetic-center-build keyword in html
    const idx = html.indexOf('KineticCenterBuild');
    if (idx !== -1) {
        console.log(html.slice(idx - 100, idx + 1500));
    } else {
        console.log('KineticCenterBuild not found directly, searching for "kinetic"');
        const kIdx = html.indexOf('kinetic');
        console.log(html.slice(kIdx, kIdx + 500));
    }
}

