
const { app, BrowserWindow } = require('electron');
const path = require('path');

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
            nodeIntegration: false
        }
    });

    // Load the login page
    mainWindow.loadFile(
        path.join(__dirname, 'src', 'index.html')
    );
    //CONSEGUIR VER A CONSOLA NO ELECTRON mainWindow.webContents.openDevTools();
}

// Create application window
app.whenReady().then(() => {

    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });

});

// Close application when all windows are closed
app.on('window-all-closed', () => {

    if (process.platform !== 'darwin') {
        app.quit();
    }

});
