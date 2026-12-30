const fs = require('fs');
const bladeContent = fs.readFileSync('resources/views/guest/pages/profil/tentang/index.blade.php', 'utf8');
const lines = bladeContent.split('\n');
lines.forEach((l, i) => {
    if (l.includes('@section') || l.includes('@endsection')) {
        console.log(i + 1, l);
    }
});

