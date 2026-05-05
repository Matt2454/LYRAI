const { app, BrowserWindow, screen, ipcMain } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  // Get the primary display
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;
  
  // Calculate position for top-right corner with some padding
  const windowWidth = 120;
  const windowHeight = 120;
  const padding = 20;
  const x = screenWidth - windowWidth - padding;
  const y = padding;

  // Create the browser window with frameless, transparent settings
  mainWindow = new BrowserWindow({
    width: windowWidth,
    height: windowHeight,
    x: x,
    y: y,
    frame: false,
    transparent: true,
    alwaysOnTop: true, // Higher level always on top
    skipTaskbar: true,
    resizable: false,
    show: false, // Don't show until ready to prevent flickering
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      enableRemoteModule: false,
      nodeIntegration: false,
      backgroundThrottling: false, // Prevent throttling when not focused
      offscreen: false, // Keep onscreen for better performance
      webSecurity: true
    }
  });

  // Load the HTML file
  mainWindow.loadFile('src/index.html');

  // Show window when ready to prevent white flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // Optimize for performance
    mainWindow.webContents.setBackgroundThrottling(false);
    
    // Set performance preferences
    mainWindow.webContents.setFrameRate(60); // Cap at 60fps
  });

  // Open DevTools in development mode
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  }

  // Don't ignore mouse events - ensure clicks are captured
  mainWindow.setIgnoreMouseEvents(false);
  
  // Handle window focus - ensure events are always captured
  mainWindow.on('focus', () => {
    mainWindow.setIgnoreMouseEvents(false);
  });

  mainWindow.on('blur', () => {
    // Still capture events even when not focused
    mainWindow.setIgnoreMouseEvents(false);
  });

  // Handle window resizing for dashboard
  ipcMain.handle('resize-window', (event, width, height) => {
    if (mainWindow) {
      const primaryDisplay = screen.getPrimaryDisplay();
      const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;
      const padding = 20;
      
      // Calculate new position to stay in corner
      const x = screenWidth - width - padding;
      const y = padding;
      
      mainWindow.setBounds({ x, y, width, height });
    }
  });

  // Handle pure glass window styling
  mainWindow.once('show', () => {
    // Remove any window decorations
    mainWindow.setResizable(false);
    mainWindow.setMovable(false);
    mainWindow.setMinimizable(false);
    mainWindow.setMaximizable(false);
    
    // Ensure pure transparency
    mainWindow.setBackgroundColor('#00000000');
    
    // Start cursor position tracking
    startCursorTracking(mainWindow);
  });
}

// Cursor position tracking system
let cursorTrackingInterval = null;
let lastCursorPos = { x: 0, y: 0 };
let cursorVelocity = 0;

function startCursorTracking(window) {
  // Initialize cursor position
  try {
    lastCursorPos = screen.getCursorScreenPoint();
  } catch (error) {
    console.log('Could not get initial cursor position');
  }
  
  // Track cursor position every 100ms
  cursorTrackingInterval = setInterval(() => {
    try {
      const currentPos = screen.getCursorScreenPoint();
      const velocity = calculateCursorVelocity(currentPos, lastCursorPos);
      
      // Send velocity to renderer process
      window.webContents.send('cursor-velocity', {
        velocity: velocity,
        position: currentPos,
        timestamp: Date.now()
      });
      
      lastCursorPos = currentPos;
      cursorVelocity = velocity;
    } catch (error) {
      // Silently handle errors (cursor might be outside screen bounds)
    }
  }, 100); // 100ms sampling interval
}

function calculateCursorVelocity(currentPos, lastPos) {
  // Simple Manhattan distance calculation (CPU efficient)
  const dx = Math.abs(currentPos.x - lastPos.x);
  const dy = Math.abs(currentPos.y - lastPos.y);
  const distance = dx + dy;
  
  // Convert to pixels per second (100ms interval)
  return distance * 10; // Multiply by 10 since we sample every 100ms
}

function stopCursorTracking() {
  if (cursorTrackingInterval) {
    clearInterval(cursorTrackingInterval);
    cursorTrackingInterval = null;
  }
}

// App event handlers
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// Prevent multiple instances
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    // Someone tried to run a second instance, focus our window
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}
