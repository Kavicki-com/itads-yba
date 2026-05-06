/**
 * Text Styles Tokens — Expanded Typography Scale
 *
 * Fully comprehensive semantic typography scale covering all sizing needs.
 * Built using the primitive typography tokens (families, weights, sizes).
 */

import { fontFamilyByWeight, fontSizes, fontWeights } from './typography';

export const textStyles = {
    // ---------------------------------------------------------
    // DISPLAY (Montserrat, Bold) - Para números hero, banners
    // ---------------------------------------------------------
    'display/l': {
        fontFamily: fontFamilyByWeight.title.bold,
        fontSize: fontSizes['2xl'], // 32
        fontWeight: fontWeights.bold,
    },
    'display/m': {
        fontFamily: fontFamilyByWeight.title.bold,
        fontSize: fontSizes.xl, // 28
        fontWeight: fontWeights.bold,
    },
    'display/s': {
        fontFamily: fontFamilyByWeight.title.bold,
        fontSize: fontSizes.l, // 24
        fontWeight: fontWeights.bold,
    },

    // ---------------------------------------------------------
    // TITLE (Montserrat, Bold) - Para cabeçalhos de seções
    // ---------------------------------------------------------
    'title/l': {
        fontFamily: fontFamilyByWeight.title.bold,
        fontSize: fontSizes.l, // 24
        fontWeight: fontWeights.bold,
    },
    'title/m': {
        fontFamily: fontFamilyByWeight.title.bold,
        fontSize: fontSizes.ml, // 20
        fontWeight: fontWeights.bold,
    },
    'title/s': {
        fontFamily: fontFamilyByWeight.title.bold,
        fontSize: fontSizes.ms, // 16
        fontWeight: fontWeights.bold,
    },
    'title/xs': {
        fontFamily: fontFamilyByWeight.title.bold,
        fontSize: fontSizes.m, // 14
        fontWeight: fontWeights.bold,
    },

    // ---------------------------------------------------------
    // SUBTITLE (Inter, Medium) - Para apoio de títulos
    // ---------------------------------------------------------
    'subtitle/l': {
        fontFamily: fontFamilyByWeight.body.medium,
        fontSize: fontSizes.l, // 24
        fontWeight: fontWeights.medium,
    },
    'subtitle/m': {
        fontFamily: fontFamilyByWeight.body.medium,
        fontSize: fontSizes.ml, // 20
        fontWeight: fontWeights.medium,
    },
    'subtitle/s': {
        fontFamily: fontFamilyByWeight.body.medium,
        fontSize: fontSizes.ms, // 16
        fontWeight: fontWeights.medium,
    },

    // ---------------------------------------------------------
    // BODY (Inter, Regular & Bold) - Para textos longos e descrições
    // ---------------------------------------------------------
    'body/l': {
        fontFamily: fontFamilyByWeight.body.regular,
        fontSize: fontSizes.ms, // 16
        fontWeight: fontWeights.regular,
    },
    'body/l-bold': {
        fontFamily: fontFamilyByWeight.body.bold,
        fontSize: fontSizes.ms, // 16
        fontWeight: fontWeights.bold,
    },
    'body/m': {
        fontFamily: fontFamilyByWeight.body.regular,
        fontSize: fontSizes.m, // 14
        fontWeight: fontWeights.regular,
    },
    'body/m-bold': {
        fontFamily: fontFamilyByWeight.body.bold,
        fontSize: fontSizes.m, // 14
        fontWeight: fontWeights.bold,
    },
    'body/s': {
        fontFamily: fontFamilyByWeight.body.regular,
        fontSize: fontSizes.sm, // 12
        fontWeight: fontWeights.regular,
    },
    'body/s-bold': {
        fontFamily: fontFamilyByWeight.body.bold,
        fontSize: fontSizes.sm, // 12
        fontWeight: fontWeights.bold,
    },

    // ---------------------------------------------------------
    // LABEL (Inter, Medium) - Para botões, inputs, tags
    // ---------------------------------------------------------
    'label/l': {
        fontFamily: fontFamilyByWeight.body.medium,
        fontSize: fontSizes.ms, // 16
        fontWeight: fontWeights.medium,
    },
    'label/m': {
        fontFamily: fontFamilyByWeight.body.medium,
        fontSize: fontSizes.m, // 14
        fontWeight: fontWeights.medium,
    },
    'label/s': {
        fontFamily: fontFamilyByWeight.body.medium,
        fontSize: fontSizes.sm, // 12
        fontWeight: fontWeights.medium,
    },

    // ---------------------------------------------------------
    // CAPTION (Inter, Medium & Bold) - Para textos de apoio mínimos
    // ---------------------------------------------------------
    'caption/m': {
        fontFamily: fontFamilyByWeight.body.medium,
        fontSize: fontSizes.sm, // 12
        fontWeight: fontWeights.medium,
    },
    'caption/s': {
        fontFamily: fontFamilyByWeight.body.medium,
        fontSize: fontSizes.s, // 8
        fontWeight: fontWeights.medium,
    },
    'caption/s-bold': {
        fontFamily: fontFamilyByWeight.body.bold,
        fontSize: fontSizes.s, // 8
        fontWeight: fontWeights.bold,
    },
} as const;

export type TextStyleVariant = keyof typeof textStyles;

// Helpers to extract logical groupings for components if needed
export type DisplayVariant = Extract<TextStyleVariant, `display/${string}`>;
export type TitleVariant = Extract<TextStyleVariant, keyof typeof textStyles & `title/${string}`>;
export type SubtitleVariant = Extract<TextStyleVariant, `subtitle/${string}`>;
export type BodyVariant = Extract<TextStyleVariant, `body/${string}`>;
export type LabelVariant = Extract<TextStyleVariant, `label/${string}`>;
export type CaptionVariant = Extract<TextStyleVariant, `caption/${string}`>;
