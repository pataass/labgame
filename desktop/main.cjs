// Desktop window for the built game in dist/.
const { app, BrowserWindow, Menu, net, protocol, session } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

// The save lives in localStorage under this origin. Changing it orphans every desktop save.
const ORIGIN = 'app://chemworks';
const ROOT = path.join(__dirname, 'dist');

app.commandLine.appendSwitch('force_high_performance_gpu');

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    show: false,
    backgroundColor: '#0f1216',
    title: 'CHEMWORKS',
    icon: path.join(__dirname, 'icon.png'),
  });
  win.once('ready-to-show', () => {
    win.maximize();
    win.show();
  });
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    }
  });
  // The game never leaves its own page.
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(`${ORIGIN}/`)) event.preventDefault();
  });
  win.on('closed', () => {
    win = null;
  });
  win.loadURL(`${ORIGIN}/index.html`);
}

// Two windows would overwrite each other's save.
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null); // also removes Ctrl+R and Ctrl+W, which are easy to hit while walking
    protocol.handle('app', (request) => {
      const { pathname } = new URL(request.url);
      const file = path.join(ROOT, decodeURIComponent(pathname));
      if (!file.startsWith(ROOT + path.sep)) return new Response('Not found', { status: 404 });
      return net.fetch(pathToFileURL(file).toString());
    });
    session.defaultSession.setPermissionRequestHandler((_wc, permission, allow) => allow(permission === 'pointerLock'));
    createWindow();
  });

  app.on('window-all-closed', () => {
    session.defaultSession.flushStorageData();
    app.quit();
  });
}
