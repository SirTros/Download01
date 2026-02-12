const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1024,
    height: 768,
    fullscreen: false,        // není fullscreen
    resizable: true,          // okno lze roztáhnout
    autoHideMenuBar: true,    // skryje horní menu
    icon: path.join(__dirname, 'assets', 'SirTros-logo.ico'), // tvoje ikona
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // Načtení OS z GitHubu
  win.loadURL('https://sirtros.github.io/Windows-123-OS-1/Nacitani.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
