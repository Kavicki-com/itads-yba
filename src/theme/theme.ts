/**
 * Consolidated Theme Object
 *
 * Single source of truth for the entire design system.
 * All tokens are composed here and exported as both value and type.
 */

import { borderRadius, borderSize } from './borders';
import { background, contentColors, surfaceColors } from './colors';
import { primitiveColors, primitiveSize } from './primitives';
import { gap, margin, padding } from './spacing';
import { textStyles } from './textStyles';
import { fontFamilies, fontFamilyByWeight, fontSizes, fontWeights } from './typography';

export const theme = {
    colors: {
        background,
        primitive: primitiveColors,
        surface: surfaceColors,
        content: contentColors,
    },
    typography: {
        families: fontFamilies,
        familyByWeight: fontFamilyByWeight,
        weights: fontWeights,
        sizes: fontSizes,
        styles: textStyles,
    },
    spacing: {
        primitive: primitiveSize,
        padding,
        gap,
        margin,
    },
    borders: {
        size: borderSize,
        radius: borderRadius,
    },
} as const;

export type Theme = typeof theme;

