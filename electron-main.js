const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let serverProcess;
let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 850,
    title: "Our Lady of Mercy - Parish Management Software",
    webPreferences: {
      nodeIntegration: false
    }
  });

  mainWindow.loadURL('http://localhost:3000');

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', () => {
  // Start Node Express server
  const serverScript = path.join(__dirname, 'server.js');
  serverProcess = spawn('node', [serverScript]);

  serverProcess.stdout.on('data', (data) => {
    console.log(`Server: ${data}`);
  });

  setTimeout(createWindow, 1500);
});

app.on('window-all-closed', () => {
  if (serverProcess) serverProcess.kill();
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
