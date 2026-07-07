/**
 * Single source of truth for the "Quiet Confidence" brand palette.
 *
 * Consumed by BOTH:
 *  - tailwind.config.js  (via `require('./src/config/colors').colors`)  -> className tokens
 *  - React Native JS      (via `import { colors } from '@config/colors'`) -> ActivityIndicator,
 *    LinearGradient, Icon color, StyleSheet, placeholderTextColor, etc.
 *
 * Keep these values in sync with tailwind.config.js. This replaces the stale
 * Material-green palette that used to live in src/config/theme.ts.
 */
const colors = {
  // Primary brand color - Deep forest green ("Quiet Confidence" aesthetic)
  primary: {
    DEFAULT: '#2D5A4A',
    50: '#F0F5F3',
    100: '#D1E0DA',
    200: '#A3C2B5',
    300: '#75A391',
    400: '#4D8670',
    500: '#2D5A4A',
    600: '#264D3F',
    700: '#1F4034',
    800: '#183329',
    900: '#11261E',
  },
  // Neutral grays - Warmer undertones
  neutral: {
    50: '#FAFAF9',
    100: '#F5F5F4',
    200: '#E7E5E4',
    300: '#D6D3D1',
    400: '#A8A29E',
    500: '#78716C',
    600: '#57534E',
    700: '#44403C',
    800: '#292524',
    900: '#1C1917',
  },
  success: {
    DEFAULT: '#2D5A4A',
    50: '#F0F5F3',
    100: '#D1E0DA',
    500: '#2D5A4A',
    600: '#264D3F',
    700: '#1F4034',
  },
  warning: {
    DEFAULT: '#D4A574',
    50: '#FDF8F3',
    100: '#F9EDE0',
    500: '#D4A574',
    600: '#B87333',
    700: '#9A5F2A',
  },
  error: {
    DEFAULT: '#B54548',
    50: '#FEF2F2',
    100: '#FCDEDE',
    500: '#B54548',
    600: '#9A3A3D',
    700: '#7F2F32',
  },
  info: {
    DEFAULT: '#4A7C8C',
    50: '#F0F6F8',
    100: '#D9E8EC',
    500: '#4A7C8C',
    600: '#3D6673',
    700: '#30505A',
  },
  // Commitment state colors
  state: {
    draft: '#A8A29E',
    active: '#2D5A4A',
    completed: '#4A7C8C',
    broken: '#B54548',
    cancelled: '#78716C',
  },
  // Gradient color pairs for cards
  gradient: {
    'success-from': '#2D5A4A',
    'success-to': '#1F4034',
    'warning-from': '#D4A574',
    'warning-to': '#B87333',
    'danger-from': '#B54548',
    'danger-to': '#9A3A3D',
    'primary-from': '#2D5A4A',
    'primary-to': '#183329',
    'neutral-from': '#57534E',
    'neutral-to': '#44403C',
    'forest-from': '#2D5A4A',
    'forest-to': '#11261E',
    'copper-from': '#B87333',
    'copper-to': '#8B5A2B',
    'sage-from': '#87A878',
    'sage-to': '#6B8B5E',
  },
  // Accent colors - Warm, premium feel
  accent: {
    warm: '#D4A574',
    copper: '#B87333',
    sage: '#87A878',
    cream: '#F5F0EB',
    gold: '#D4A574',
    silver: '#A8A29E',
    bronze: '#B87333',
    indigo: '#4A5568',
  },
  // Surface colors for cards
  surface: {
    DEFAULT: '#FFFFFF',
    secondary: '#FAFAF9',
    tertiary: '#F5F5F4',
    elevated: '#FFFFFF',
    cream: '#F5F0EB',
    dark: '#1C1917',
    'dark-secondary': '#292524',
    'dark-tertiary': '#44403C',
  },
  // Health status colors
  health: {
    excellent: '#2D5A4A',
    good: '#4D8670',
    fair: '#D4A574',
    poor: '#B54548',
  },
};

module.exports = { colors };
