/**
 * Theme Module - Public API
 *
 * Re-exports all theme-related modules for clean imports:
 *   import { theme, ThemeProvider, Theme } from '@/src/theme';
 */

export * from './borders';
export * from './colors';
export * from './primitives';
export * from './spacing';
export * from './textStyles'; // Added this line
export { theme, type Theme } from './theme';
export { ThemeProvider } from './ThemeProvider';
export * from './typography';

// Individual token modules for granular imports
export { borderRadius, borderSize } from './borders';
export { background, contentColors, surfaceColors } from './colors';
export { primitiveColors, primitiveSize } from './primitives';
export { gap, margin, padding } from './spacing';

