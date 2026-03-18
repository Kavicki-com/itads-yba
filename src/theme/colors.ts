/**
 * Semantic Color Tokens
 * 
 * Colors mapped to semantic meaning (surface backgrounds, content text, etc).
 * Use these in components instead of primitive colors.
 * 
 * Source: tokens/semantic.json → surface, content
 */

// ─── Background ──────────────────────────────────────────

export const background = '#f5f5f5' as const;

// ─── Surface Colors ──────────────────────────────────────

export const surfaceColors = {
    standard: '#fafafa',
    grey: '#dadada',
    primary: '#2a613d',
    primaryLight: '#cae8d4',
    secondary: '#ff9200',
    secondaryLight: '#fbdeb1',
    accent: '#65d040',
    error: '#f2415a',
    errorLight: '#fab3bd',
    errorExtraLight: '#feecee',
    success: '#3eab2e',
    successLight: '#b7e9a4',
    successExtraLight: '#eefae9',
    warning: '#f39200',
    warningLight: '#f9c87e',
    warningExtraLight: '#fdf2e0',
    info: '#3fa6cd',
    infoLight: '#8ad2e2',
    infoExtraLight: '#e2f4f8',
    hover: 'rgba(250, 250, 250, 0.08)',
} as const;

// ─── Content Colors ──────────────────────────────────────

export const contentColors = {
    dark: '#1f1f1f',
    medium: '#5f5f5f',
    light: '#fafafa',
    primary: '#2a613d',
    primaryLight: '#98d2ac',
    secondary: '#e97700',
    secondaryLight: '#f9c87e',
    error: '#e5102e',
    errorLight: '#fab3bd',
    success: '#3eab2e',
    successLight: '#b7e9a4',
    warning: '#ef8600',
    warningLight: '#f9c87e',
    info: '#2e86ad',
    infoLight: '#8ad2e2',
    disable: '#7f7f7f',
    lightGrey: '#dadada',
    hover: 'rgba(250, 250, 250, 0.16)',
} as const;
