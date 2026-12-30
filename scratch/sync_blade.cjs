const fs = require('fs');

const goPath = 'go-app/templates/pages/profil_tentang.html';
const bladePath = 'resources/views/guest/pages/profil/tentang/index.blade.php';

const goContent = fs.readFileSync(goPath, 'utf8');

const headMatch = goContent.match(/\{\{define "head"\}\}([\s\S]*?)\{\{end\}\}/);
const contentMatch = goContent.match(/\{\{define "content"\}\}([\s\S]*?)\{\{end\}\}/);
const scriptsMatch = goContent.match(/\{\{define "scripts"\}\}([\s\S]*?)\{\{end\}\}/);

if (!headMatch || !contentMatch || !scriptsMatch) {
    console.error('Failed to parse Go template blocks');
    process.exit(1);
}

const bladeOutput = `@extends('guest.layouts.main')

@section('document.head')` + headMatch[1].trimEnd() + `
@endsection

@section('document.body')` + contentMatch[1].trimEnd() + `
` + scriptsMatch[1].trim() + `
@endsection
`;

fs.writeFileSync(bladePath, bladeOutput, 'utf8');
console.log('Successfully synchronized Blade with Go template!');
