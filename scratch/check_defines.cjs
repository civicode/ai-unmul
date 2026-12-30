const fs = require('fs');
const goContent = fs.readFileSync('go-app/templates/pages/profil_tentang.html', 'utf8');
const lines = goContent.split('\n');
lines.forEach((l, i) => {
    if (l.includes('{{define') || l.includes('{{end}}')) {
        console.log(i + 1, l);
    }
});

