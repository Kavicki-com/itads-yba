/**
 * Spacing Tokens
 * 
 * Padding, gap, and margin scales for consistent layout.
 * Values are numeric (pixels) for React Native.
 * 
 * Source: tokens/semantic.json → padding, gap, margin
 */

// ─── Padding ─────────────────────────────────────────────

export const padding = {
    empty: 0,
    xs: 4,
    s: 8,
    sm: 12,
    m: 16,
    ml: 20,
    l: 24,
    xl: 32,
    '2xl': 40,
} as const;

// ─── Gap ─────────────────────────────────────────────────

export const gap = {
    empty: 0,
    xs: 4,
    s: 8,
    sm: 12,
    m: 16,
    l: 24,
    xl: 28,
    '2xl': 32,
} as const;

// ─── Margin ──────────────────────────────────────────────

export const margin = {
    empty: 0,
    xs: 4,
    s: 8,
    sm: 12,
    m: 16,
    ml: 20,
    l: 24,
    xl: 32,
} as const;
