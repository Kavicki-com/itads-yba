/**
 * Title
 *
 * Heading text component using Montserrat font family.
 * Supports display and title variants mapped from the design system textStyles tokens.
 */

import React, { useMemo } from 'react';
import { Text as RNText, StyleSheet, type TextProps as RNTextProps } from 'react-native';
import { useTheme } from 'styled-components/native';
import { textStyles, type DisplayVariant, type TitleVariant } from '../../theme/textStyles';

export type TitleComponentVariant = DisplayVariant | TitleVariant;

export interface TitleProps extends RNTextProps {
    variant?: TitleComponentVariant;
    color?: string;
    children: React.ReactNode;
}

const getStyleVariant = (variant: TitleComponentVariant) => {
    return textStyles[variant] || textStyles['title/m'];
};

export const Title: React.FC<TitleProps> = ({
    variant = 'title/m',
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
