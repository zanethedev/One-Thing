const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 280,
    height: 405,
    
    resizable: true,
    minWidth: 240,
    maxWidth: 330,
    maxHeight: 405,

    maximizable: false,
    fullscreenable: false,
    frame: false,
    alwaysOnTop: true, 

    transparent: false,
    webPreferences: {
      preload: path.join(__dirname,"preload.js"),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile("index.html");
}

ipcMain.on("close-window", (event) => {
  app.quit();
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});