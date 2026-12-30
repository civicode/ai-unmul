const http = require('http');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const ARTIFACTS = 'C:/Users/Miez/.gemini/antigravity/brain/9ae60431-3fe3-45ec-9f5d-32eaac2d8f5a';

(async () => {
    const port = 9992;
    const tempDir = path.join(process.env.TEMP || 'C:/Users/Miez/AppData/Local/Temp', 'cdp_pure_' + Date.now());
    const filePath = path.resolve('scratch/test_kinetic_pure.html');
    const fileUrl = 'file:///' + filePath.replace(/\\/g, '/');

    const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
        '--remote-debugging-port=' + port,
        '--headless=new',
        '--window-size=1024,620',
        '--user-data-dir=' + tempDir,
        fileUrl
    ]);

    let wsUrl = null;
    for (let i = 0; i < 30; i++) {
        await new Promise(r => setTimeout(r, 200));
        try {
            const list = await new Promise((res, rej) => {
                http.get('http://127.0.0.1:' + port + '/json', r => {
                    let d = ''; r.on('data', c => d += c); r.on('end', () => res(JSON.parse(d)));
                }).on('error', rej);
            });
            const p = list.find(x => x.type === 'page');
            if (p) { wsUrl = p.webSocketDebuggerUrl; break; }
        } catch(e) {}
    }

    const ws = new WebSocket(wsUrl);
    await new Promise(r => ws.onopen = r);
    let id = 1;
    const send = (method, params = {}) => new Promise(r => {
        const curId = id++;
        const handler = evt => {
            const msg = JSON.parse(evt.data);
            if (msg.id === curId) { ws.removeEventListener('message', handler); r(msg.result); }
        };
        ws.addEventListener('message', handler);
        ws.send(JSON.stringify({ id: curId, method, params }));
    });

    await send('Runtime.enable');
    await send('Page.enable');
    await new Promise(r => setTimeout(r, 1000));

    // Scroll to section
    await send('Runtime.evaluate', {
        expression: `window.goToChapter(0);`
    });
    await new Promise(r => setTimeout(r, 800));

    let shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS, 'pure_kinetic_ch0.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved pure_kinetic_ch0.png');

    // Chapter 3 (Otak)
    await send('Runtime.evaluate', { expression: `window.goToChapter(3);` });
    await new Promise(r => setTimeout(r, 800));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS, 'pure_kinetic_ch3.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved pure_kinetic_ch3.png');

    // Light Mode Chapter 0
    await send('Runtime.evaluate', {
        expression: `
            document.documentElement.setAttribute('data-theme', 'ai_unmul_light');
            document.documentElement.classList.remove('dark');
            window.goToChapter(0);
        `
    });
    await new Promise(r => setTimeout(r, 800));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS, 'pure_kinetic_light.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved pure_kinetic_light.png');

    // Mobile (390 x 844)
    await send('Emulation.setDeviceMetricsOverride', {
        width: 390, height: 844, deviceScaleFactor: 2, mobile: true
    });
    await send('Runtime.evaluate', {
        expression: `
            document.documentElement.setAttribute('data-theme', 'ai_unmul_dark');
            document.documentElement.classList.add('dark');
            window.goToChapter(0);
        `
    });
    await new Promise(r => setTimeout(r, 800));
    shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(ARTIFACTS, 'pure_kinetic_mobile.png'), Buffer.from(shot.data, 'base64'));
    console.log('Saved pure_kinetic_mobile.png');

    chrome.kill();
    console.log('Done test captures!');
    process.exit(0);
})();

