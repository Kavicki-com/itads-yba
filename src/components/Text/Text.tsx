/**
 * Text
 *
 * Body text component using Inter font family.
 * Supports subtitle, body, label, and caption variants mapped from design system textStyles tokens.
 */

import React, { useMemo } from 'react';
import { Text as RNText, StyleSheet, type TextProps as RNTextProps } from 'react-native';
import { useTheme } from 'styled-components/native';
import {
    textStyles,
    type BodyVariant,
    type CaptionVariant,
    type LabelVariant,
    type SubtitleVariant,
    type DisplayVariant,
    type TitleVariant,
} from '../../theme/textStyles';

export type TextComponentVariant = 
    | DisplayVariant 
    | TitleVariant 
    | SubtitleVariant 
    | BodyVariant 
    | LabelVariant 
    | CaptionVariant;

export interface TextProps extends RNTextProps {
    variant?: TextComponentVariant;
    color?: string;
    children: React.ReactNode;
}

const getStyleVariant = (variant: TextComponentVariant) => {
    return textStyles[variant] || textStyles['body/m'];
};

export const Text: React.FC<TextProps> = ({
    variant = 'body/m',
    color,
    children,
    style,
    ...rest
}) => {
    const theme = useTheme();

    const textStyle = useMemo(() => {
        const styleDef = getStyleVariant(variant);
        return StyleSheet.create({
            text: {
                fontFamily: styleDef.fontFamily,
                fontSize: styleDef.fontSize,
                fontWeight: styleDef.fontWeight,
                color: color ?? theme.colors.content.dark,
                letterSpacing: 0,
            },
        });
    }, [theme, variant, color]);

    return (
        <RNText style={[textStyle.text, style]} {...rest}>
            {children}
        </RNText>
    );
};
