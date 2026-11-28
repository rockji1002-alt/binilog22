// index.html을 이 컴퓨터 안의 작은 서버로 띄워서 http://localhost 주소로 열어요.
// file:// 로 열면 구글 로그인이 안 되기 때문이고, localhost 는 Firebase 승인된 도메인에 기본으로 들어 있어요.
const { app, BrowserWindow, shell } = require('electron');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 51789;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json',
  '.js': 'text/javascript',
  '.png': 'image/png',
};

function startServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const name = req.url.split('?')[0] === '/' ? 'index.html' : path.basename(req.url.split('?')[0]);
      const file = path.join(__dirname, name);
      fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404); res.end(); return; }
        res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.on('error', reject);
    server.listen(PORT, '127.0.0.1', () => resolve());
  });
}

// 구글은 Electron 이름이 들어간 접속을 막는 경우가 있어서 일반 Chrome처럼 보이게 해요.
const CHROME_UA = `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${process.versions.chrome} Safari/537.36`;

async function createWindow() {
  try { await startServer(); } catch (e) { /* 이미 떠 있으면 그대로 사용 */ }
  const win = new BrowserWindow({
    width: 520,
    height: 860,
    title: '비니로그',
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
  });
  win.webContents.setUserAgent(CHROME_UA);
  win.webContents.setWindowOpenHandler(({ url }) => {
    // 구글 로그인 팝업은 앱 안의 새 창으로, 그 밖의 링크는 기본 브라우저로 열어요.
    if (/accounts\.google\.com|firebaseapp\.com|googleapis\.com/.test(url)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: { width: 480, height: 680, autoHideMenuBar: true },
      };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('did-create-window', child => child.webContents.setUserAgent(CHROME_UA));
  win.loadURL(`http://localhost:${PORT}/`);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
