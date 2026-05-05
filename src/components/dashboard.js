// Dashboard component for Lyrai - handles the dashboard expansion and content management
class Dashboard {
    constructor() {
        this.container = document.getElementById('lyrai-container');
        this.core = document.getElementById('lyrai-core');
        this.dashboardContent = document.getElementById('dashboard-content');
        this.squircleContent = document.querySelector('.squircle-content');
        
        this.isExpanded = false;
        this.userName = 'User'; // Could be personalized later
        
        // Dashboard elements
        this.greeting = document.getElementById('greeting');
        this.currentState = document.getElementById('current-state');
        this.aiInsight = document.getElementById('ai-insight');
        this.currentTime = document.getElementById('current-time');
        this.closeButton = document.getElementById('close-button');
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupActivityStateListener();
        this.startClock();
        this.updateGreeting();
    }

    setupEventListeners() {
        // Click on squircle to expand to dashboard
        this.container.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleDashboard();
        });

        // Close button click
        if (this.closeButton) {
            this.closeButton.addEventListener('click', (e) => {
                e.stopPropagation();
                this.collapseDashboard();
            });
        }

        // Click outside to collapse
        document.addEventListener('click', (e) => {
            if (this.isExpanded && !this.container.contains(e.target)) {
                this.collapseDashboard();
            }
        });

        // Prevent collapse when clicking inside dashboard
        this.dashboardContent.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    setupActivityStateListener() {
        // Listen for activity state changes from monitor
        document.addEventListener('activityStateChanged', (e) => {
            const { newState, metrics } = e.detail;
            this.updateActivityState(newState, metrics);
        });
    }

    toggleDashboard() {
        if (this.isExpanded) {
            this.collapseDashboard();
        } else {
            this.expandDashboard();
        }
    }

    expandDashboard() {
        this.isExpanded = true;
        
        // Add dashboard class for expansion
        this.container.classList.add('dashboard');
        this.container.classList.remove('expanded');
        
        console.log('Expanding dashboard - adding dashboard class');
        
        // Hide squircle content and show dashboard with scale pop effect
        setTimeout(() => {
            if (this.squircleContent) {
                this.squircleContent.style.display = 'none';
            }
            if (this.dashboardContent) {
                this.dashboardContent.style.display = 'flex';
                
                // Apply enhanced scale pop effect
                this.dashboardContent.style.transform = 'scale(0.8) translateY(20px)';
                this.dashboardContent.style.opacity = '0';
                
                // Trigger the enhanced pop animation
                setTimeout(() => {
                    this.dashboardContent.style.transform = 'scale(1) translateY(0)';
                    this.dashboardContent.style.opacity = '1';
                }, 50);
            }
        }, 100); // Reduced delay for smoother animation
        
        // Update window size (will be handled by main process)
        this.updateWindowSize();
        
        // Update content
        this.updateDashboardContent();
    }

    collapseDashboard() {
        this.isExpanded = false;
        
        console.log('Collapsing dashboard - removing dashboard class');
        
        // Fade out dashboard content
        if (this.dashboardContent) {
            this.dashboardContent.style.opacity = '0';
        }
        
        setTimeout(() => {
            // Hide dashboard and show squircle
            if (this.dashboardContent) {
                this.dashboardContent.style.display = 'none';
            }
            if (this.squircleContent) {
                this.squircleContent.style.display = 'flex';
            }
            
            // Remove dashboard class
            this.container.classList.remove('dashboard');
        }, 400);
        
        // Restore window size
        this.restoreWindowSize();
    }

    async updateWindowSize() {
        // Communicate with main process to resize window
        if (window.electronAPI) {
            try {
                await window.electronAPI.resizeWindow(350, 450);
            } catch (error) {
                console.log('Window resize not yet implemented, using CSS fallback');
            }
        }
    }

    async restoreWindowSize() {
        // Communicate with main process to restore window size
        if (window.electronAPI) {
            try {
                await window.electronAPI.resizeWindow(120, 120);
            } catch (error) {
                console.log('Window resize not yet implemented, using CSS fallback');
            }
        }
    }

    updateGreeting() {
        const hour = new Date().getHours();
        let greeting = 'Hey';
        
        if (hour < 12) {
            greeting = 'Good morning';
        } else if (hour < 18) {
            greeting = 'Good afternoon';
        } else {
            greeting = 'Good evening';
        }
        
        this.greeting.textContent = `${greeting}, ${this.userName}`;
    }

    updateActivityState(state, metrics) {
        // Update status display
        this.currentState.textContent = state;
        this.currentState.className = 'status-value ' + state.toLowerCase().replace(' ', '-');
        
        // Update AI insight based on state
        this.updateAIInsight(state, metrics);
        
        // Add special handling for Frenetic state
        if (state === 'Frenetic') {
            this.handleFreneticState();
        }
    }

    handleFreneticState() {
        // Add visual emphasis for frenetic state
        const statusCard = document.querySelector('.status-card');
        if (statusCard) {
            statusCard.style.background = 'rgba(255, 180, 50, 0.1)';
            statusCard.style.borderColor = 'rgba(255, 180, 50, 0.2)';
        }
        
        // Update breath indicator to amber
        const breathIndicator = document.querySelector('.breath-indicator');
        if (breathIndicator) {
            breathIndicator.style.background = 'radial-gradient(circle, rgba(255, 180, 50, 0.4) 0%, transparent 70%)';
        }
        
        // Reset after 30 seconds
        setTimeout(() => {
            this.resetFreneticStyling();
        }, 30000);
    }

    resetFreneticStyling() {
        const statusCard = document.querySelector('.status-card');
        if (statusCard) {
            statusCard.style.background = 'rgba(255, 255, 255, 0.06)';
            statusCard.style.borderColor = 'rgba(255, 255, 255, 0.15)';
        }
        
        const breathIndicator = document.querySelector('.breath-indicator');
        if (breathIndicator) {
            breathIndicator.style.background = 'radial-gradient(circle, rgba(100, 200, 255, 0.3) 0%, transparent 70%)';
        }
    }

    updateAIInsight(state, metrics) {
        // Get activity monitor instance for AI insights
        const monitor = window.activityMonitor;
        if (monitor) {
            const insight = monitor.getAIInsight();
            this.aiInsight.textContent = insight;
        } else {
            // Fallback insights based on state
            const insights = {
                'Deep Flow': [
                    "You're working hard, remember to breathe.",
                    "Intense concentration! Take a break in 5 minutes.",
                    "High productivity, maintain this energy."
                ],
                'Active': [
                    "Good work pace, keep it up!",
                    "Steady activity, you are making progress!",
                    "Balanced work, maintain this rhythm."
                ],
                'Reflecting': [
                    "Reflection moment, take a break.",
                    "Slow down a bit, your brain needs rest.",
                    "Smart pause, recharge your energy."
                ],
                'Frenetic': [
                    "Deep breath. The cursor is racing, take it slow.",
                    "Slow down your pace, your brain needs peace.",
                    "Stop for a moment, breathe and restart slowly.",
                    "Too much hurry! Take a mindful break."
                ]
            };
            
            const stateInsights = insights[state] || insights['Reflecting'];
            const randomInsight = stateInsights[Math.floor(Math.random() * stateInsights.length)];
            this.aiInsight.textContent = randomInsight;
        }
    }

    updateDashboardContent() {
        // Get current activity state
        const monitor = window.activityMonitor;
        if (monitor) {
            const metrics = monitor.getCurrentMetrics();
            this.updateActivityState(metrics.currentState, metrics);
        }
    }

    startClock() {
        this.updateClock();
        setInterval(() => {
            this.updateClock();
        }, 1000); // Update every second
    }

    updateClock() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        this.currentTime.textContent = `${hours}:${minutes}`;
    }

    // Public methods for external control
    setUserName(name) {
        this.userName = name;
        this.updateGreeting();
    }

    forceUpdate() {
        this.updateDashboardContent();
        this.updateGreeting();
    }

    // Animation helpers for liquid transitions
    animateStateTransition(oldState, newState) {
        // Add subtle animation when state changes
        const statusCard = document.querySelector('.status-card');
        if (statusCard) {
            statusCard.style.transform = 'scale(1.05)';
            statusCard.style.background = 'rgba(255, 255, 255, 0.1)';
            
            setTimeout(() => {
                statusCard.style.transform = 'scale(1)';
                statusCard.style.background = 'rgba(255, 255, 255, 0.06)';
            }, 300);
        }
    }

    // Performance optimization
    pauseAnimations() {
        // Pause non-essential animations when dashboard is expanded
        const breathIndicator = document.querySelector('.breath-indicator');
        if (breathIndicator) {
            breathIndicator.style.animationPlayState = 'paused';
        }
    }

    resumeAnimations() {
        // Resume animations when dashboard is collapsed
        const breathIndicator = document.querySelector('.breath-indicator');
        if (breathIndicator) {
            breathIndicator.style.animationPlayState = 'running';
        }
    }

    // Handle window resize for responsive behavior
    handleResize() {
        if (this.isExpanded) {
            // Adjust dashboard content for smaller screens if needed
            const width = window.innerWidth;
            if (width < 400) {
                this.container.style.transform = 'scale(0.8)';
            } else {
                this.container.style.transform = 'scale(1)';
            }
        }
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new Dashboard();
});

// Handle window resize events
window.addEventListener('resize', () => {
    if (window.dashboard) {
        window.dashboard.handleResize();
    }
});
