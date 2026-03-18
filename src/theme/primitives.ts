/**
 * Primitive Design Tokens
 * 
 * Raw values that serve as the foundation for the design system.
 * These should NOT be used directly in components — use semantic tokens instead.
 * 
 * Source: tokens/primitive.json
 */

// ─── Sizes ───────────────────────────────────────────────

export const primitiveSize = {
    nano: 1,
    micro: 2,
    xs: 4,
    s: 8,
    sm: 12,
    m: 16,
    ml: 20,
    l: 24,
    xl: 28,
    '2xl': 32,
    '3xl': 40,
    '4xl': 48,
    '5xl': 56,
    '6xl': 64,
    '7xl': 72,
    '8xl': 80,
    '9xl': 92,
    '10xl': 104,
} as const;

// ─── Color Palettes ──────────────────────────────────────

export const primitiveLime = {
    50: '#eefae9',
    100: '#d4f2c8',
    200: '#b7e9a4',
    300: '#98df7d',
    400: '#7ed85f',
    500: '#65d040',
    600: '#55bf38',
    700: '#3eab2e',
    800: '#239623',
    900: '#00740e',
} as const;

export const primitiveYellow = {
    50: '#fdf2e0',
    100: '#fbdeb1',
    200: '#f9c87e',
    300: '#f6b24b',
    400: '#f5a125',
    500: '#f39200',
    600: '#ef8600',
    700: '#e97700',
    800: '#e36700',
    900: '#d94d00',
} as const;

export const primitiveNeutral = {
    0: '#fafafa',
    50: '#f5f5f5',
    100: '#dadada',
    200: '#bfbfbf',
    300: '#9f9f9f',
    400: '#7f7f7f',
    500: '#5f5f5f',
    600: '#3f3f3f',
    700: '#1f1f1f',
    800: '#080808',
} as const;

export const primitiveOrange = {
    50: '#fff2df',
    100: '#ffdeb1',
    200: '#ffc97e',
    300: '#ffb34a',
    400: '#ffa222',
    500: '#ff9200',
    600: '#fb8600',
    700: '#f57600',
    800: '#ef6500',
    900: '#e64900',
} as const;

export const primitiveRed = {
    50: '#feecee',
    100: '#feecee',
    200: '#fab3bd',
    300: '#f78c9c',
    400: '#f5667a',
    500: '#f2415a',
    600: '#e5102e',
    700: '#ac0c22',
    800: '#730817',
    900: '#39040b',
    950: '#080808',
} as const;

export const primitiveGreen = {
    50: '#e6f4eb',
    100: '#cae8d4',
    200: '#98d2ac',
    300: '#62bb81',
    400: '#41955e',
    500: '#2a613d',
    600: '#224e31',
    700: '#193924',
    800: '#193924',
    900: '#193924',
    950: '#112719',
} as const;

export const primitiveBlue = {
    50: '#e2f4f8',
    100: '#b6e4ed',
    200: '#8ad2e2',
    300: '#66c0d8',
    400: '#50b3d2',
    500: '#3fa6cd',
    600: '#3899bf',
    700: '#2e86ad',
    800: '#2b759a',
    900: '#205678',
} as const;

export const primitiveColors = {
    lime: primitiveLime,
    yellow: primitiveYellow,
    neutral: primitiveNeutral,
    orange: primitiveOrange,
    red: primitiveRed,
    green: primitiveGreen,
    blue: primitiveBlue,
} as const;
