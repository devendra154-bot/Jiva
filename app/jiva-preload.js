const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  transcript: (fn) => ipcRenderer.on("jiva:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("jiva:action", op, data),
  watch: (fn) => ipcRenderer.on("jiva:event", (_, data) => fn(data)),
});
