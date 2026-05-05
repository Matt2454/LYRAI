// Squircle component for Lyrai - handles the liquid-like shape morphing
class SquircleComponent {
    constructor() {
        this.core = document.getElementById('lyrai-core');
        this.container = document.getElementById('lyrai-container');
        this.isExpanded = false;
        this.isHovering = false;
        
        this.init();
    }

    init() {
        this.setupLiquidTransitions();
        this.setupCornerMorphing();
        this.setupGlowEffects();
    }

    setupLiquidTransitions() {
        // Enhanced liquid transition system
        this.container.addEventListener('mouseenter', () => {
            this.isHovering = true;
            this.liquidExpand();
        });

        this.container.addEventListener('mouseleave', () => {
            this.isHovering = false;
            if (!this.isExpanded) {
                this.liquidContract();
            }
        });
    }

    liquidExpand() {
        // Liquid-like expansion with dynamic corner morphing
        this.core.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        // Morph to more rounded shape during expansion
        this.animateCornerRadius(24, 28, 600);
        
        // Add subtle scale and rotation for liquid feel
        this.core.style.transform = 'scale(1.05) rotate(1deg)';
        
        // Enhance glassmorphism during hover
        this.core.style.background = 'rgba(255, 255, 255, 0.12)';
        this.core.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        
        // Liquid ripple effect
        this.createRippleEffect();
    }

    liquidContract() {
        // Smooth liquid contraction
        this.core.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        // Return to original squircle shape
        this.animateCornerRadius(28, 24, 600);
        
        this.core.style.transform = 'scale(1) rotate(0deg)';
        this.core.style.background = 'rgba(255, 255, 255, 0.08)';
        this.core.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    }

    animateCornerRadius(fromRadius, toRadius, duration) {
        const startTime = Date.now();
        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function for smooth liquid motion
            const easeProgress = this.easeInOutCubic(progress);
            const currentRadius = fromRadius + (toRadius - fromRadius) * easeProgress;
            
            this.core.style.borderRadius = `${currentRadius}px`;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    }

    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    setupCornerMorphing() {
        // Dynamic corner morphing based on mouse position
        document.addEventListener('mousemove', (e) => {
            if (this.isHovering) {
                const rect = this.container.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const distanceX = Math.abs(e.clientX - centerX);
                const distanceY = Math.abs(e.clientY - centerY);
                const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
                
                // Morph corners based on mouse proximity
                const maxDistance = 200;
                const morphFactor = Math.max(0, 1 - distance / maxDistance);
                const cornerRadius = 24 + morphFactor * 8; // 24px to 32px
                
                this.core.style.borderRadius = `${cornerRadius}px`;
            }
        });
    }

    setupGlowEffects() {
        // Dynamic glow that responds to interaction
        const glowEffect = document.querySelector('.glow-effect');
        
        this.container.addEventListener('mouseenter', () => {
            if (glowEffect) {
                glowEffect.style.opacity = '0.8';
                glowEffect.style.transform = 'scale(1.2)';
            }
        });

        this.container.addEventListener('mouseleave', () => {
            if (glowEffect) {
                glowEffect.style.opacity = '0.3';
                glowEffect.style.transform = 'scale(1)';
            }
        });
    }

    createRippleEffect() {
        // Create liquid ripple effect on hover
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.2) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            pointer-events: none;
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        
        this.core.appendChild(ripple);
        
        // Animate ripple
        setTimeout(() => {
            ripple.style.width = '120px';
            ripple.style.height = '120px';
            ripple.style.opacity = '0';
        }, 10);
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    // Method for expanding to show wellness messages
    expandForMessage() {
        this.isExpanded = true;
        this.container.classList.add('expanded');
        
        // Liquid expansion to message size
        this.core.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        this.animateCornerRadius(28, 32, 600);
        
        // Enhanced glassmorphism for expanded state
        this.core.style.background = 'rgba(255, 255, 255, 0.15)';
        this.core.style.borderColor = 'rgba(255, 255, 255, 0.4)';
        
        // Add subtle liquid animation
        this.liquidPulse();
    }

    contractFromMessage() {
        this.isExpanded = false;
        this.container.classList.remove('expanded');
        
        // Liquid contraction back to normal
        this.core.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        this.animateCornerRadius(32, 24, 600);
        
        this.core.style.background = 'rgba(255, 255, 255, 0.08)';
        this.core.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    }

    liquidPulse() {
        // Subtle pulsing animation when expanded
        let pulseCount = 0;
        const maxPulses = 3;
        
        const pulse = () => {
            if (pulseCount < maxPulses && this.isExpanded) {
                this.core.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    this.core.style.transform = 'scale(1)';
                    pulseCount++;
                    setTimeout(pulse, 200);
                }, 200);
            }
        };
        
        setTimeout(pulse, 300);
    }
}

// Initialize squircle component
document.addEventListener('DOMContentLoaded', () => {
    new SquircleComponent();
});
