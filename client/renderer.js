const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld("electron", {
    getDomain: () => ipcRenderer.invoke("get-domain")
})