# Lyrai - Ambient Wellness Interface

Lyrai is a revolutionary ambient wellness interface for Windows that seamlessly monitors your wellbeing and workflow without interruptions. It manifests as a fluid "squircle" in the corner of your screen, pulsing gently and providing subtle wellness reminders.

## Introduction

Lyrai represents the future of human-centric computing - an interface that feels alive and responsive to your work patterns. Through advanced **Liquid Transitions** and **Glassmorphism design**, it creates an **Ambient Wellness** experience that enhances productivity without disrupting your flow.

## Key Features

### Ambient Design
- **Squircle with Smooth Corners**: Modern form factor with ultra-smooth corners (iOS/macOS aesthetic)
- **Extreme Glassmorphism**: Background blur effects with subtle, luminous borders
- **Liquid Transitions**: Extremely fluid state transitions with cubic-bezier easing
- **Intelligent Positioning**: Appears in screen corners without interfering with workflow

### Human-Centric Monitoring
- **Activity Detection**: Background monitoring of mouse, keyboard, and cursor velocity
- **Smart Reminders**: 30-minute work session wellness prompts
- **Fluid Interactions**: Liquid expansion on hover with seamless animations
- **Visual Feedback**: Color-coded indicators for different activity states
- **Emotional Intelligence**: Detects frantic behavior and provides calming interventions

### Dashboard Interface
- **Click-to-Expand**: Transforms from squircle to 350x450px information dashboard
- **Real-time States**: Deep Flow, Active, Reflecting, and Frenetic state monitoring
- **AI Insights**: Contextual messages based on work patterns and cursor tracking
- **Clock & Weather Widget**: Minimal time and weather display
- **Performance Metrics**: Live cursor velocity and keystroke frequency tracking

### Performance Optimized
- **Low Resource Usage**: <1% CPU, <50MB RAM footprint
- **Efficient Rendering**: 60fps with optimized animations
- **Dynamic Adaptation**: Adapts to available hardware resources
- **Cursor Velocity Tracking**: Real-time monitoring without impacting mouse fluidity

## Design Philosophy

### Squircle Aesthetic
The squircle form factor represents the perfect balance between geometric precision and organic comfort. With 24px border radius and smooth corners, it creates a visually pleasing presence that's neither too rigid nor too soft.

### Glassmorphism Design
Extreme glassmorphism with 20px backdrop blur creates a seamless integration with your desktop environment. The interface appears as a layer of pure glass floating above your workspace, with subtle borders and luminous effects that respond to interaction.

### Liquid Transitions
All state transitions use cubic-bezier(0.4, 0, 0.2, 1) easing to create liquid-like animations. The expansion from squircle to dashboard feels organic and responsive, never jarring or mechanical.

## Installation

### Prerequisites
- Node.js 16+
- Windows 10/11

### Quick Setup
```bash
# Clone the repository
git clone https://github.com/your-username/lyrai.git
cd lyrai

# Install dependencies
npm install

# Launch the application
npm start
```

### Development
```bash
# Development mode with DevTools
npm run dev

# Build for distribution
npm run build
```

## Usage

### Basic Interactions
- **Hover**: Pass mouse over Lyrai for fluid expansion
- **Click**: Click to manually expand/collapse dashboard
- **Auto Reminders**: 30-minute activity triggers wellness messages
- **Frenetic Detection**: Fast cursor movement triggers calming interventions

### Activity States
- **Deep Flow**: High productivity state with focused work patterns
- **Active**: Moderate activity with consistent engagement
- **Reflecting**: Low activity periods suggesting rest
- **Frenetic**: Stress detection with amber alerts and breathing reminders

### Wellness Messages
Lyrai provides gentle prompts such as:
- "Did you drink water in the last 30 minutes?"
- "Time to stretch your shoulders and neck"
- "Remember to rest your eyes"
- "Take a deep breath and relax your shoulders"
- "Deep breath. The cursor is moving too fast, you go calmly."

## Customization

### Configuration
Modify `config/settings.json` to customize:
- Window position and corner preference
- Reminder intervals and thresholds
- Custom wellness messages
- Colors and animation timing
- Frenetic state sensitivity

### Themes and Appearance
- Automatic glassmorphism with background blur
- Dynamic corners responding to mouse proximity
- Adaptive glow effects based on interaction
- Amber color scheme for stress detection

## Technical Architecture

### Framework
- **Electron.js**: Cross-platform desktop application
- **HTML/CSS/JavaScript**: Native web interface
- **Node.js**: Input monitoring and cursor tracking system

### File Structure
```
lyrai/
├── main.js              # Electron main process
├── preload.js           # Security bridge
├── src/
│   ├── index.html       # Main interface
│   ├── styles.css       # Glassmorphism styles
│   ├── renderer.js      # Renderer logic
│   └── components/
│       ├── squircle.js  # Liquid form component
│       ├── monitor.js   # Activity monitoring
│       └── dashboard.js # Dashboard interface
├── config/
│   └── settings.json    # App configuration
└── package.json         # Dependencies and scripts
```

## Performance

### Optimizations
- `requestAnimationFrame` for smooth animations
- Event throttling to reduce CPU load
- Efficient memory management with rolling windows
- GPU-accelerated rendering
- Cursor velocity tracking at 100ms intervals

### Minimum Requirements
- **CPU**: 1GHz single-core
- **RAM**: 2GB available
- **OS**: Windows 10 1903+
- **Storage**: 50MB

## Troubleshooting

### Common Issues
**Lyrai won't start:**
```bash
# Check Node.js version
node --version  # Should be 16+

# Reinstall dependencies
npm install --force
```

**Slow performance:**
- Close background applications
- Check Windows updates
- Restart Lyrai occasionally

**Window not visible:**
- Check position in `config/settings.json`
- Try different corner position (top-left, bottom-right)

**Cursor tracking issues:**
- Ensure Electron has screen permissions
- Check for conflicting mouse software
- Restart application to reset tracking

## Contributing

Contributions welcome!
1. Fork the project
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit (`git commit -m 'Add amazing feature'`)
4. Push (`git push origin feature/amazing-feature`)
5. Pull Request

## License

MIT License - see `LICENSE` file for details.

## Vision

Lyrai aims to transform how we interact with technology in the workplace, making wellness a natural experience rather than a task. The goal is to create an interface that feels like a living part of the operating system, not an external application.

Through **Human-Centric Monitoring** and **Emotional Intelligence**, Lyrai represents the next evolution in ambient computing - software that truly sees and understands your work patterns.

---

**Built with ❤️ for digital wellness**
