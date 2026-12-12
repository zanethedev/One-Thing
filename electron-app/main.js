const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 280,
    height: 385,
    
    resizable: true,
    maxWidth: 330,
    maxHeight: 385,

    maximizable: false,
    fullscreenable: false,
    frame: false,
    alwaysOnTop: true, 

    backgroundColor: "#FFF8F0",

    transparent: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});