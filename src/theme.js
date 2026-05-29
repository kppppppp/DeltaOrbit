/**
 * Reusable Cinematic Design System System
 * DeltaOrbit Tech & Media
 */

export const colors = {
  // Deep space obsidian base
  bgDarkBase: '#030306',
  bgDarkPanel: '#07070c',
  bgDarkCard: '#0d0d16',
  bgDarkInput: 'rgba(13, 13, 22, 0.65)',
  
  // Neon accents
  accentCyan: '#00f2fe',
  accentBlue: '#4facfe',
  accentPurple: '#7f00ff',
  accentMagenta: '#e100ff',
  accentNeonGreen: '#39ff14',
  
  // Gradients
  gradientCyber: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
  gradientOrbit: 'linear-gradient(135deg, #7f00ff 0%, #e100ff 100%)',
  gradientFusion: 'linear-gradient(90deg, #00f2fe 0%, #4facfe 30%, #7f00ff 70%, #e100ff 100%)',
  gradientText: 'linear-gradient(180deg, #ffffff 0%, #a2a2a6 100%)',
  
  // Text scales
  textPrimary: '#f5f5f7',
  textSecondary: '#86868b',
  textMuted: '#6e6e73',
  
  // Glassmorphic transparency variables
  glassBg: 'rgba(7, 7, 12, 0.7)',
  glassBorder: 'rgba(255, 255, 255, 0.05)',
  glassBorderHover: 'rgba(255, 255, 255, 0.12)',
  glassShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
};

export const fonts = {
  sans: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  display: "'Outfit', 'Inter', sans-serif"
};

// Physics-based spring and inertia presets for Framer Motion
export const animationPresets = {
  // Cinematic camera spring zoom
  cameraSpring: {
    type: 'spring',
    stiffness: 70,
    damping: 18,
    mass: 1.2,
    restDelta: 0.001
  },
  
  // Fast micro-interaction hover blip
  hoverSpring: {
    type: 'spring',
    stiffness: 300,
    damping: 15
  },
  
  // Drawer slider ease
  drawerSpring: {
    type: 'spring',
    stiffness: 150,
    damping: 22
  },
  
  // Scrolling warp acceleration preset
  hyperspaceWarp: {
    duration: 0.8,
    ease: [0.16, 1, 0.3, 1] // cubic ease-out
  }
};
