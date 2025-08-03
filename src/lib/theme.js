/**
 * Theme configuration for NovaSync application
 * This file centralizes all design tokens and provides consistent theming across the application
 */

export const theme = {
  colors: {
    // Primary brand colors
    primary: {
      DEFAULT: '#00FF41', // Neural green
      light: '#32FF7E',   // Electric lime
      tint: '#8FE0A4',    // Green tint
      dark: '#00CC33',    // Darker green
    },
    
    // Background colors
    background: {
      DEFAULT: '#000000', // Pure black
      secondary: '#0F1419', // Carbon black
      tertiary: '#1A1F2E',  // Obsidian
    },
    
    // Text colors
    text: {
      primary: '#FFFFFF',
      secondary: '#CCCCCC',
      accent: '#00FF41', // Neural green
    },
    
    // Accent colors for UI elements
    accent: {
      blue: '#00AAFF',
      purple: '#A742F5',
      red: '#FF3A3A',
      orange: '#FF7E32',
      yellow: '#FFCC00',
      cyan: '#00FFFF',
    },
    
    // Utility colors
    utility: {
      success: '#00FF41',
      warning: '#FFCC00',
      error: '#FF3A3A',
      info: '#00AAFF',
    },
  },
  
  // Typography settings
  typography: {
    fontFamily: {
      base: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      heading: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      mono: "'JetBrains Mono', monospace",
    },
    
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem',  // 36px
      '5xl': '3rem',     // 48px
      '6xl': '3.75rem',  // 60px
      '7xl': '4.5rem',   // 72px
      '8xl': '6rem',     // 96px
      '9xl': '8rem',     // 128px
    },
    
    fontWeight: {
      thin: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900',
    },
  },
  
  // Spacing system
  spacing: {
    0: '0',
    px: '1px',
    0.5: '0.125rem', // 2px
    1: '0.25rem',    // 4px
    1.5: '0.375rem', // 6px
    2: '0.5rem',     // 8px
    2.5: '0.625rem', // 10px
    3: '0.75rem',    // 12px
    3.5: '0.875rem', // 14px
    4: '1rem',       // 16px
    5: '1.25rem',    // 20px
    6: '1.5rem',     // 24px
    7: '1.75rem',    // 28px
    8: '2rem',       // 32px
    9: '2.25rem',    // 36px
    10: '2.5rem',    // 40px
    11: '2.75rem',   // 44px
    12: '3rem',      // 48px
    14: '3.5rem',    // 56px
    16: '4rem',      // 64px
    20: '5rem',      // 80px
    24: '6rem',      // 96px
    28: '7rem',      // 112px
    32: '8rem',      // 128px
    36: '9rem',      // 144px
    40: '10rem',     // 160px
    44: '11rem',     // 176px
    48: '12rem',     // 192px
    52: '13rem',     // 208px
    56: '14rem',     // 224px
    60: '15rem',     // 240px
    64: '16rem',     // 256px
    72: '18rem',     // 288px
    80: '20rem',     // 320px
    96: '24rem',     // 384px
  },
  
  // Animation settings
  animation: {
    // Timing functions
    easing: {
      default: 'cubic-bezier(0.4, 0, 0.2, 1)',
      linear: 'linear',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
      inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
    
    // Animation durations
    duration: {
      faster: '100ms',
      fast: '200ms',
      normal: '300ms',
      slow: '500ms',
      slower: '700ms',
    },
  },
  
  // Effects settings
  effects: {
    // Shadow styles
    shadow: {
      sm: '0 1px 2px 0 rgba(0, 255, 65, 0.05)',
      DEFAULT: '0 1px 3px 0 rgba(0, 255, 65, 0.1), 0 1px 2px 0 rgba(0, 255, 65, 0.06)',
      md: '0 4px 6px -1px rgba(0, 255, 65, 0.1), 0 2px 4px -1px rgba(0, 255, 65, 0.06)',
      lg: '0 10px 15px -3px rgba(0, 255, 65, 0.1), 0 4px 6px -2px rgba(0, 255, 65, 0.05)',
      xl: '0 20px 25px -5px rgba(0, 255, 65, 0.1), 0 10px 10px -5px rgba(0, 255, 65, 0.04)',
      '2xl': '0 25px 50px -12px rgba(0, 255, 65, 0.25)',
      inner: 'inset 0 2px 4px 0 rgba(0, 255, 65, 0.06)',
      none: 'none',
      glow: '0 0 20px rgba(0, 255, 65, 0.3)',
      'glow-strong': '0 0 40px rgba(0, 255, 65, 0.6)',
    },
    
    // Blur effects
    blur: {
      none: '0',
      sm: '4px',
      DEFAULT: '8px',
      md: '12px',
      lg: '16px',
      xl: '24px',
      '2xl': '40px',
      '3xl': '64px',
    },
  },
  
  // Breakpoint settings
  breakpoints: {
    xs: '320px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  
  // Z-index scale
  zIndex: {
    0: '0',
    10: '10',
    20: '20',
    30: '30',
    40: '40',
    50: '50',
    auto: 'auto',
    
    // Special cases
    dropdown: '1000',
    sticky: '1100',
    fixed: '1200',
    drawer: '1300',
    modal: '1400',
    popover: '1500',
    tooltip: '1600',
    toast: '1700',
  },
};

// Helper functions for accessing theme values
export const getColor = (path) => {
  return path.split('.').reduce((obj, key) => obj?.[key], theme.colors) || theme.colors.primary.DEFAULT;
};

export const getSpacing = (value) => {
  return theme.spacing[value] || value;
};

export default theme;
