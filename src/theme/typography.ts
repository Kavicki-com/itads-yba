/**
 * Typography Tokens
 * 
 * Font families, weights, and sizes for the design system.
 * Montserrat is used for headings/titles, Inter for body text.
 * 
 * Source: tokens/typo.json
 */

// ─── Font Families ───────────────────────────────────────

export const fontFamilies = {
    title: 'Montserrat',
    body: 'Inter',
} as const;

// ─── Font Weights ────────────────────────────────────────
// Values are strings for React Native fontWeight compatibility

export const fontWeights = {
    light: '300' as const,
    regular: '400' as const,
    medium: '500' as const,
    bold: '700' as const,
};

// ─── Font Sizes ──────────────────────────────────────────
// Values in pixels (numeric for React Native)

export const fontSizes = {
    s: 8,
    sm: 12,
    m: 14,
    ms: 16,
    ml: 20,
    l: 24,
    xl: 28,
    '2xl': 32,
} as const;
