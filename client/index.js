const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('path')
const domain = process.env.DOMAIN || "localhost:3000"

function createWindow() {

    const mainWindow = new BrowserWindow({
        width: 1366,
        height: 768,

        minWidth: 800,
        minHeight: 600,

        resizable: true,
        autoHideMenuBar: true,

        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            preload: path.join(__dirname, 'renderer.js')
        }
    });

    mainWindow.loadFile(
        path.join(__dirname, 'src', 'index.html')
    );
    //CONSEGUIR VER A CONSOLA NO ELECTRON mainWindow.webContents.openDevTools();
}


app.whenReady().then(() => {

    ipcMain.handle("get-domain", () => {
        return domain
    })

    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });

});


app.on('window-all-closed', () => {

    if (process.platform !== 'darwin') {
        app.quit();
    }

});
