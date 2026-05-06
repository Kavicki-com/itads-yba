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

// D5.10: weight-specific PostScript names. The mobile app loads
// Inter_300Light/400Regular/500Medium/700Bold and Montserrat_*
// via @expo-google-fonts; the bare 'Montserrat' / 'Inter' aliases
// in App.tsx pin to a single weight, so on Expo Web a style that
// only sets fontFamily: 'Montserrat' + fontWeight: 500 silently
// renders as the aliased weight (700) regardless of fontWeight.
// Use these per-weight names so each variant binds to the
// correctly-loaded font face.
export const fontFamilyByWeight = {
    title: {
        light: 'Montserrat_300Light',
        regular: 'Montserrat_400Regular',
        medium: 'Montserrat_500Medium',
        bold: 'Montserrat_700Bold',
    },
    body: {
        light: 'Inter_300Light',
        regular: 'Inter_400Regular',
        medium: 'Inter_500Medium',
        bold: 'Inter_700Bold',
    },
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
