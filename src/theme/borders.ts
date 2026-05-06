/**
 * Border Tokens
 * 
 * Border width and radius scales.
 * Values are numeric (pixels) for React Native.
 * 
 * Source: tokens/semantic.json → border
 */

// ─── Border Size ─────────────────────────────────────────

export const borderSize = {
    s: 1,
    m: 2,
    l: 4,
} as const;

// ─── Border Radius ───────────────────────────────────────

export const borderRadius = {
    xs: 2,
    s: 4,
    m: 8,
    l: 16,
    pill: 999,
} as const;
