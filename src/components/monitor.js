// Ultra-light Activity monitoring component for Lyrai
class ActivityMonitor {
    constructor() {
        this.isActive = false;
        this.lastActivityTime = Date.now();
        this.workSessionStart = Date.now();
        this.inactivityThreshold = 30 * 60 * 1000; // 30 minutes
        this.checkInterval = null;
        
        // Ultra-light tracking variables
        this.keystrokes = [];
        this.mouseMovements = [];
        this.lastMousePos = { x: 0, y: 0 };
        this.keystrokesPerSecond = 0;
        this.mouseMovementsPerSecond = 0;
        this.currentState = 'Reflecting';
        
        // Cursor velocity tracking
        this.cursorVelocities = [];
        this.cursorVelocityPerSecond = 0;
        this.lastCursorTime = Date.now();
        
        // Frenetic state detection
        this.freneticSamples = [];
        this.freneticThresholds = {
            cursorVelocity: 500,  // pixels per second
            keystrokeFreq: 8,     // keystrokes per second
            duration: 15000,      // 15 seconds
            confirmationCount: 10  // number of samples to confirm
        };
        
        // Activity thresholds
        this.thresholds = {
            deepFlow: { keystrokes: 5, mouseMovements: 100 },
            active: { keystrokes: 2, mouseMovements: 50 },
            reflecting: { keystrokes: 0, mouseMovements: 10 }
        };
        
        // Wellness messages
        this.wellnessMessages = [
            "Did you drink water in the last 30 minutes?",
            "Time to stretch your shoulders and neck",
            "Remember to blink and rest your eyes",
            "How about a quick walk around the room?",
            "Take a deep breath and relax your shoulders",
            "Time to adjust your posture",
            "Have you looked away from the screen recently?",
            "Consider a quick mindfulness moment"
        ];
        
        // AI insights based on activity
        this.aiInsights = {
            deepFlow: [
                "Stai lavorando sodo, ricordati di respirare.",
                "Concentrazione intensa! Fai una pausa tra 5 minuti.",
                "Produttività elevata, mantieni questa energia.",
                "Sei in uno stato di flow profondo, eccellente!"
            ],
            active: [
                "Buon ritmo di lavoro, continua così!",
                "Attività costante, stai facendo progressi.",
                "Lavoro equilibrato, mantieni questo ritmo.",
                "Produttività stabile, ottimo andamento."
            ],
            reflecting: [
                "Momento di riflessione, prenditi una pausa.",
                "Rallenta un po', il cervello ha bisogno di riposo.",
                "Pausa intelligente, ricarica le energie.",
                "Respira profondamente e ricomincia dopo."
            ],
            frenetic: [
                "Respiro profondo. Il cursore corre troppo, tu vai con calma.",
                "Rallenta il ritmo, il cervello ha bisogno di pace.",
                "Fermati un attimo, respira e ricomincia lentamente.",
                "Troppo fretta! Prenditi una pausa consapevole."
            ]
        };
        
        this.init();
    }

    init() {
        this.setupActivityDetection();
        this.setupCursorVelocityTracking();
        this.startMonitoring();
    }

    setupActivityDetection() {
        // Ultra-light mouse movement tracking with throttling
        let mouseThrottle = null;
        document.addEventListener('mousemove', (e) => {
            if (!mouseThrottle) {
                mouseThrottle = setTimeout(() => {
                    this.trackMouseMovement(e);
                    mouseThrottle = null;
                }, 16); // ~60fps throttle
            }
        });

        // Ultra-light keystroke tracking
        document.addEventListener('keydown', (e) => {
            this.trackKeystroke(e);
        });

        // Click detection
        document.addEventListener('click', () => {
            this.recordActivity('click');
        });

        // Scroll detection
        document.addEventListener('wheel', () => {
            this.recordActivity('scroll');
        });
        
        // Start activity calculation loop
        this.startActivityCalculation();
    }

    setupCursorVelocityTracking() {
        // Listen for cursor velocity events from main process
        if (window.electronAPI) {
            window.electronAPI.onCursorVelocity((event, data) => {
                this.handleCursorVelocity(data);
            });
        }
    }

    handleCursorVelocity(data) {
        const { velocity, position, timestamp } = data;
        
        // Store velocity data
        this.cursorVelocities.push({ velocity, timestamp });
        
        // Keep only last 5 seconds of data
        const fiveSecondsAgo = Date.now() - 5000;
        this.cursorVelocities = this.cursorVelocities.filter(v => v.timestamp > fiveSecondsAgo);
        
        // Calculate average velocity per second
        this.updateCursorVelocityMetrics();
        
        // Check for frenetic activity
        this.checkFreneticActivity(velocity);
    }

    updateCursorVelocityMetrics() {
        const now = Date.now();
        const oneSecondAgo = now - 1000;
        
        // Get velocities from last second
        const recentVelocities = this.cursorVelocities.filter(v => v.timestamp > oneSecondAgo);
        
        if (recentVelocities.length > 0) {
            // Calculate average velocity
            const totalVelocity = recentVelocities.reduce((sum, v) => sum + v.velocity, 0);
            this.cursorVelocityPerSecond = totalVelocity / recentVelocities.length;
        } else {
            this.cursorVelocityPerSecond = 0;
        }
    }

    checkFreneticActivity(cursorVelocity) {
        const now = Date.now();
        
        // Check if current activity exceeds frenetic thresholds
        const isFreneticCursor = cursorVelocity > this.freneticThresholds.cursorVelocity;
        const isFreneticKeystrokes = this.keystrokesPerSecond > this.freneticThresholds.keystrokeFreq;
        
        if (isFreneticCursor || isFreneticKeystrokes) {
            // Add to frenetic samples
            this.freneticSamples.push({
                timestamp: now,
                cursorVelocity: this.cursorVelocityPerSecond,
                keystrokeFreq: this.keystrokesPerSecond
            });
            
            // Keep only samples from last 15 seconds
            const fifteenSecondsAgo = now - this.freneticThresholds.duration;
            this.freneticSamples = this.freneticSamples.filter(s => s.timestamp > fifteenSecondsAgo);
            
            // Check if we have enough samples to confirm frenetic state
            if (this.freneticSamples.length >= this.freneticThresholds.confirmationCount) {
                this.activateFreneticState();
            }
        } else {
            // Gradually reduce frenetic samples when activity is normal
            if (this.freneticSamples.length > 0) {
                this.freneticSamples = this.freneticSamples.slice(-Math.floor(this.freneticThresholds.confirmationCount * 0.8));
            }
        }
    }

    activateFreneticState() {
        if (this.currentState !== 'Frenetic') {
            const oldState = this.currentState;
            this.currentState = 'Frenetic';
            
            // Trigger state change event
            this.onStateChange(oldState, 'Frenetic');
            
            // Auto-exit frenetic state after 30 seconds if activity normalizes
            setTimeout(() => {
                if (this.currentState === 'Frenetic') {
                    this.reassessNormalState();
                }
            }, 30000);
        }
    }

    reassessNormalState() {
        // Check if activity has returned to normal levels
        const recentSamples = this.freneticSamples.slice(-5); // Check last 5 samples
        const avgCursorVelocity = recentSamples.reduce((sum, s) => sum + s.cursorVelocity, 0) / recentSamples.length;
        const avgKeystrokeFreq = recentSamples.reduce((sum, s) => sum + s.keystrokeFreq, 0) / recentSamples.length;
        
        if (avgCursorVelocity < this.freneticThresholds.cursorVelocity * 0.7 && 
            avgKeystrokeFreq < this.freneticThresholds.keystrokeFreq * 0.7) {
            // Return to normal state assessment
            this.updateActivityState();
        }
    }

    trackMouseMovement(e) {
        const now = Date.now();
        const movement = Math.sqrt(
            Math.pow(e.clientX - this.lastMousePos.x, 2) + 
            Math.pow(e.clientY - this.lastMousePos.y, 2)
        );
        
        this.lastMousePos = { x: e.clientX, y: e.clientY };
        this.mouseMovements.push({ time: now, distance: movement });
        
        // Keep only last 5 seconds of data
        this.mouseMovements = this.mouseMovements.filter(m => now - m.time < 5000);
        
        this.recordActivity('mouse');
    }

    trackKeystroke(e) {
        const now = Date.now();
        this.keystrokes.push(now);
        
        // Keep only last 5 seconds of data
        this.keystrokes = this.keystrokes.filter(k => now - k < 5000);
        
        this.recordActivity('keyboard');
    }

    startActivityCalculation() {
        setInterval(() => {
            this.calculateActivityMetrics();
        }, 1000); // Calculate every second
    }

    calculateActivityMetrics() {
        const now = Date.now();
        const oneSecondAgo = now - 1000;
        
        // Calculate keystrokes per second
        const recentKeystrokes = this.keystrokes.filter(k => k > oneSecondAgo);
        this.keystrokesPerSecond = recentKeystrokes.length;
        
        // Calculate mouse movements per second
        const recentMovements = this.mouseMovements.filter(m => m.time > oneSecondAgo);
        this.mouseMovementsPerSecond = recentMovements.reduce((sum, m) => sum + m.distance, 0);
        
        // Update current state based on thresholds
        this.updateActivityState();
    }

    updateActivityState() {
        const oldState = this.currentState;
        
        // Don't override Frenetic state unless explicitly reassessing
        if (this.currentState === 'Frenetic') {
            return;
        }
        
        if (this.keystrokesPerSecond >= this.thresholds.deepFlow.keystrokes || 
            this.mouseMovementsPerSecond >= this.thresholds.deepFlow.mouseMovements) {
            this.currentState = 'Deep Flow';
        } else if (this.keystrokesPerSecond >= this.thresholds.active.keystrokes || 
                   this.mouseMovementsPerSecond >= this.thresholds.active.mouseMovements) {
            this.currentState = 'Active';
        } else {
            this.currentState = 'Reflecting';
        }
        
        // Trigger state change event
        if (oldState !== this.currentState) {
            this.onStateChange(oldState, this.currentState);
        }
    }

    onStateChange(oldState, newState) {
        // Send state change to renderer for dashboard updates
        const event = new CustomEvent('activityStateChanged', {
            detail: { oldState, newState, metrics: this.getCurrentMetrics() }
        });
        document.dispatchEvent(event);
    }

    getCurrentMetrics() {
        return {
            keystrokesPerSecond: this.keystrokesPerSecond,
            mouseMovementsPerSecond: this.mouseMovementsPerSecond,
            cursorVelocityPerSecond: this.cursorVelocityPerSecond,
            currentState: this.currentState
        };
    }

    getAIInsight() {
        const stateKey = this.currentState.toLowerCase();
        const insights = this.aiInsights[stateKey] || this.aiInsights.reflecting;
        return insights[Math.floor(Math.random() * insights.length)];
    }

    recordActivity(type) {
        const now = Date.now();
        this.lastActivityTime = now;
        
        // Send activity data to main process for system-wide monitoring
        if (window.electronAPI) {
            // This will be enhanced to monitor system-wide activity
            console.log(`Activity detected: ${type}`);
        }
        
        // Visual feedback
        this.showActivityFeedback(type);
    }

    showActivityFeedback(type) {
        // Subtle visual feedback for different activity types
        const breathIndicator = document.querySelector('.breath-indicator');
        if (!breathIndicator) return;

        let color = 'rgba(100, 200, 255, 0.3)'; // Default blue
        
        switch(type) {
            case 'mouse':
                color = 'rgba(100, 200, 255, 0.4)';
                break;
            case 'keyboard':
                color = 'rgba(150, 100, 255, 0.4)';
                break;
            case 'click':
                color = 'rgba(255, 150, 100, 0.4)';
                break;
            case 'scroll':
                color = 'rgba(100, 255, 150, 0.4)';
                break;
        }

        breathIndicator.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        breathIndicator.style.transform = 'scale(1.3)';
        
        setTimeout(() => {
            breathIndicator.style.background = 'radial-gradient(circle, rgba(100, 200, 255, 0.3) 0%, transparent 70%)';
            breathIndicator.style.transform = 'scale(1)';
        }, 300);
    }

    startMonitoring() {
        if (this.isActive) return;
        
        this.isActive = true;
        this.workSessionStart = Date.now();
        
        // Check for wellness reminders every 30 seconds (adaptive)
        this.updateCheckInterval();
        
        console.log('Activity monitoring started');
    }

    updateCheckInterval() {
        // Adaptive interval based on system performance
        const interval = this.getOptimalInterval();
        
        if (this.checkInterval) {
            clearInterval(this.checkInterval);
        }
        
        this.checkInterval = setInterval(() => {
            this.checkWellnessReminder();
            this.optimizePerformance(); // Continuously optimize
        }, interval);
    }

    getOptimalInterval() {
        // Adaptive interval based on activity level and performance
        const timeSinceLastActivity = Date.now() - this.lastActivityTime;
        
        if (timeSinceLastActivity > 300000) { // 5 minutes inactive
            return 60000; // Check every minute when inactive
        } else if (timeSinceLastActivity > 120000) { // 2 minutes inactive
            return 45000; // Check every 45 seconds
        } else {
            return 30000; // Check every 30 seconds when active
        }
    }

    stopMonitoring() {
        if (!this.isActive) return;
        
        this.isActive = false;
        
        if (this.checkInterval) {
            clearInterval(this.checkInterval);
            this.checkInterval = null;
        }
        
        console.log('Activity monitoring stopped');
    }

    checkWellnessReminder() {
        const now = Date.now();
        const sessionDuration = now - this.workSessionStart;
        
        // Check if user has been working for 30+ minutes
        if (sessionDuration >= this.inactivityThreshold) {
            const timeSinceLastActivity = now - this.lastActivityTime;
            
            // Only show reminder if user is currently active
            if (timeSinceLastActivity < 60000) { // Active in last minute
                this.showWellnessReminder();
                this.workSessionStart = now; // Reset session start time
            }
        }
    }

    showWellnessReminder() {
        // Select random wellness message
        const randomMessage = this.wellnessMessages[Math.floor(Math.random() * this.wellnessMessages.length)];
        
        // Send message to renderer for display
        if (window.electronAPI) {
            // In a full implementation, this would trigger the main process
            console.log('Wellness reminder:', randomMessage);
        }
        
        // Direct display for now
        this.displayWellnessMessage(randomMessage);
    }

    displayWellnessMessage(message) {
        const messageContainer = document.getElementById('message-container');
        const wellnessMessage = document.getElementById('wellness-message');
        const container = document.getElementById('lyrai-container');
        
        if (!messageContainer || !wellnessMessage || !container) return;
        
        // Set message text
        wellnessMessage.textContent = message;
        
        // Expand container to show message
        container.classList.add('expanded');
        
        // Show message with animation
        setTimeout(() => {
            messageContainer.style.opacity = '1';
            wellnessMessage.style.transform = 'scale(1) translateY(0)';
        }, 100);
        
        // Auto-hide after 8 seconds
        setTimeout(() => {
            this.hideWellnessMessage();
        }, 8000);
    }

    hideWellnessMessage() {
        const messageContainer = document.getElementById('message-container');
        const wellnessMessage = document.getElementById('wellness-message');
        const container = document.getElementById('lyrai-container');
        
        if (!messageContainer || !wellnessMessage || !container) return;
        
        // Hide message
        messageContainer.style.opacity = '0';
        wellnessMessage.style.transform = 'scale(0.9) translateY(10px)';
        
        // Contract container
        setTimeout(() => {
            container.classList.remove('expanded');
        }, 400);
        
        // Clear message text
        setTimeout(() => {
            wellnessMessage.textContent = '';
        }, 800);
    }

    handleInactivityStart() {
        // Called when user becomes inactive
        console.log('User inactivity detected');
        
        // Could trigger different behaviors for inactivity
        // For now, we just log it
    }

    // Public methods for external control
    resetSession() {
        this.workSessionStart = Date.now();
        console.log('Work session reset');
    }

    getSessionDuration() {
        return Date.now() - this.workSessionStart;
    }

    getLastActivityTime() {
        return this.lastActivityTime;
    }

    // Enhanced monitoring for system-wide activity (placeholder for future implementation)
    async enableSystemWideMonitoring() {
        // This would require Node.js integration in main process
        // For now, we monitor only within the Electron window
        console.log('System-wide monitoring not yet implemented');
    }

    // Performance optimization methods
    optimizePerformance() {
        // Reduce monitoring frequency during low activity periods
        if (!this.isActive) return;
        
        const timeSinceLastActivity = Date.now() - this.lastActivityTime;
        
        if (timeSinceLastActivity > 300000) { // 5 minutes of inactivity
            // Reduce check frequency to save resources
            if (this.checkInterval) {
                clearInterval(this.checkInterval);
                this.checkInterval = setInterval(() => {
                    this.checkWellnessReminder();
                }, 60000); // Check every minute instead of 30 seconds
            }
        } else if (this.checkInterval && this.checkInterval._interval === 60000) {
            // Restore normal frequency when active
            clearInterval(this.checkInterval);
            this.checkInterval = setInterval(() => {
                this.checkWellnessReminder();
            }, 30000);
        }
    }
}

// Initialize activity monitor
document.addEventListener('DOMContentLoaded', () => {
    window.activityMonitor = new ActivityMonitor();
    console.log('Activity monitor initialized with cursor velocity tracking');
});
