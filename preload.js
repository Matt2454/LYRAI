const { contextBridge, ipcRenderer } = require('electron');

// Expose safe APIs to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // System info
  getPlatform: () => process.platform,
  
  // Window controls
  minimizeWindow: () => ipcRenderer.send('minimize-window'),
  closeWindow: () => ipcRenderer.send('close-window'),
  resizeWindow: (width, height) => ipcRenderer.invoke('resize-window', width, height),
  
  // Activity monitoring (will be implemented later)
  startActivityMonitoring: () => ipcRenderer.send('start-activity-monitoring'),
  stopActivityMonitoring: () => ipcRenderer.send('stop-activity-monitoring'),
  
  // Listen for activity events
  onActivityDetected: (callback) => ipcRenderer.on('activity-detected', callback),
  onWellnessReminder: (callback) => ipcRenderer.on('wellness-reminder', callback),
  onCursorVelocity: (callback) => ipcRenderer.on('cursor-velocity', callback),
  
  // Remove listeners
  removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel)
});

// Prevent right-click context menu
document.addEventListener('contextmenu', e => e.preventDefault());

// Prevent text selection
document.addEventListener('selectstart', e => e.preventDefault());

// Prevent drag operations
document.addEventListener('dragstart', e => e.preventDefault());
