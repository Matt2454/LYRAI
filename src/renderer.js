// Main renderer process for Lyrai
class LyraiRenderer {
    constructor() {
        this.container = document.getElementById('lyrai-container');
        this.core = document.getElementById('lyrai-core');
        this.messageContainer = document.getElementById('message-container');
        this.wellnessMessage = document.getElementById('wellness-message');
        
        this.isExpanded = false;
        this.isHovering = false;
        this.currentMessage = '';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.startBreathAnimation();
        this.setupMouseTracking();
        this.setupPureGlassAesthetic();
    }

    setupEventListeners() {
        // Mouse enter/leave for hover effects (only when not in dashboard mode)
        this.container.addEventListener('mouseenter', () => {
            if (!this.container.classList.contains('dashboard')) {
                this.handleMouseEnter();
            }
        });
        
        this.container.addEventListener('mouseleave', () => {
            if (!this.container.classList.contains('dashboard')) {
                this.handleMouseLeave();
            }
        });
        
        // Listen for wellness reminders from main process
        if (window.electronAPI) {
            window.electronAPI.onWellnessReminder((event, message) => {
                this.showWellnessMessage(message);
            });
            
            window.electronAPI.onActivityDetected((event, data) => {
                this.handleActivityDetected(data);
            });
        }
    }

    setupMouseTracking() {
        let mouseX = 0;
        let mouseY = 0;
        let currentX = 0;
        let currentY = 0;
        let animationId = null;
        let lastFrameTime = 0;

        // Throttled mouse events for performance
        let mouseMoveThrottle = null;
        document.addEventListener('mousemove', (e) => {
            if (!mouseMoveThrottle) {
                mouseMoveThrottle = setTimeout(() => {
                    mouseX = e.clientX;
                    mouseY = e.clientY;
                    mouseMoveThrottle = null;
                }, 16); // ~60fps throttle
            }
        });

        // Optimized animation with frame rate limiting
        function animate(timestamp) {
            // Limit to 30fps for performance on limited hardware
            if (timestamp - lastFrameTime < 33) { // ~30fps
                animationId = requestAnimationFrame(animate);
                return;
            }
            
            lastFrameTime = timestamp;
            
            const dx = mouseX - currentX;
            const dy = mouseY - currentY;
            
            currentX += dx * 0.05; // Reduced for smoother performance
            currentY += dy * 0.05;
            
            // Subtle parallax effect based on mouse position
            const parallaxX = (mouseX - window.innerWidth / 2) * 0.005; // Reduced intensity
            const parallaxY = (mouseY - window.innerHeight / 2) * 0.005;
            
            const glowEffect = document.querySelector('.glow-effect');
            if (glowEffect) {
                glowEffect.style.transform = 
                    `translate(${parallaxX}px, ${parallaxY}px) scale(1)`;
            }
            
            animationId = requestAnimationFrame(animate);
        }
        
        // Start animation only when needed
        this.startMouseTracking = () => {
            if (!animationId) {
                animationId = requestAnimationFrame(animate);
            }
        };
        
        this.stopMouseTracking = () => {
            if (animationId) {
                cancelAnimationFrame(animationId);
                animationId = null;
            }
        };
        
        // Start with tracking
        this.startMouseTracking();
    }

    handleMouseEnter() {
        this.isHovering = false;
        this.container.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        // Enable mouse interactions
        if (window.electronAPI) {
            // This will be handled by main process
        }
    }

    handleMouseLeave() {
        this.isHovering = false;
        
        // Auto-collapse after 3 seconds if not manually expanded
        if (!this.isExpanded) {
            setTimeout(() => {
                if (!this.isHovering && !this.isExpanded) {
                    this.collapse();
                }
            }, 3000);
        }
    }

    handleClick() {
        // Click handling is now managed by dashboard component
        // This method is kept for legacy wellness message functionality
    }

    expand() {
        this.isExpanded = true;
        this.container.classList.add('expanded');
        
        // Update window size (will be handled by main process)
        if (window.electronAPI) {
            // Signal main process to resize window
        }
    }

    collapse() {
        this.isExpanded = false;
        this.container.classList.remove('expanded');
        
        // Hide message when collapsing
        setTimeout(() => {
            if (!this.isExpanded) {
                this.hideWellnessMessage();
            }
        }, 400);
    }

    setupPureGlassAesthetic() {
        // Remove any potential borders or shadows that might create cube effects
        this.core.style.boxShadow = 'none';
        this.core.style.border = '1px solid rgba(255, 255, 255, 0.2)';
        
        // Ensure pure transparency
        this.container.style.background = 'transparent';
        this.container.style.outline = 'none';
        
        // Remove any focus outlines
        this.core.style.outline = 'none';
        this.core.style.focusRing = 'none';
        
        // Monitor for any style changes that might add unwanted borders
        this.monitorStyleChanges();
    }

    monitorStyleChanges() {
        // Use MutationObserver to detect any unwanted style changes
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
                    this.ensurePureGlass();
                }
            });
        });
        
        observer.observe(this.core, {
            attributes: true,
            attributeFilter: ['style']
        });
    }

    ensurePureGlass() {
        // Ensure no box shadows or borders that create cube effects
        if (this.core.style.boxShadow && this.core.style.boxShadow !== 'none') {
            this.core.style.boxShadow = 'none';
        }
        
        // Ensure border is only the subtle glass effect
        if (this.core.style.border && !this.core.style.border.includes('rgba(255, 255, 255, 0.2)')) {
            this.core.style.border = '1px solid rgba(255, 255, 255, 0.2)';
        }
    }

    showWellnessMessage(message) {
        this.currentMessage = message;
        this.wellnessMessage.textContent = message;
        
        // Expand to show message
        this.expand();
        
        // Auto-hide after 8 seconds
        setTimeout(() => {
            if (this.currentMessage === message) {
                this.collapse();
            }
        }, 8000);
    }

    hideWellnessMessage() {
        this.wellnessMessage.textContent = '';
        this.currentMessage = '';
    }

    handleActivityDetected(data) {
        // Visual feedback for activity detection
        if (data.type === 'mouse') {
            this.pulseColor('rgba(100, 200, 255, 0.4)');
        } else if (data.type === 'keyboard') {
            this.pulseColor('rgba(150, 100, 255, 0.4)');
        }
    }

    pulseColor(color) {
        const breathIndicator = document.querySelector('.breath-indicator');
        if (breathIndicator) {
            breathIndicator.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
            
            setTimeout(() => {
                breathIndicator.style.background = 'radial-gradient(circle, rgba(100, 200, 255, 0.3) 0%, transparent 70%)';
            }, 500);
        }
    }

    startBreathAnimation() {
        // Breath animation is handled by CSS, but we can add dynamic variations
        this.breathVariation();
    }

    breathVariation() {
        setInterval(() => {
            const breathIndicator = document.querySelector('.breath-indicator');
            if (breathIndicator && !this.isExpanded) {
                // Slight variations in breath pattern for organic feel
                const scale = 0.8 + Math.random() * 0.4;
                const opacity = 0.4 + Math.random() * 0.4;
                
                breathIndicator.style.transform = `scale(${scale})`;
                breathIndicator.style.opacity = opacity;
            }
        }, 3000);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LyraiRenderer();
    
    // Make activity monitor globally accessible
    setTimeout(() => {
        if (window.activityMonitor) {
            console.log('Activity monitor initialized and accessible');
        }
    }, 1000);
});

// Handle window resize for responsive behavior
window.addEventListener('resize', () => {
    // Will be used for responsive adjustments
});

// Prevent default drag behavior
document.addEventListener('dragover', (e) => e.preventDefault());
document.addEventListener('drop', (e) => e.preventDefault());
