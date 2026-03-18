/**
 * Surface
 *
 * Container component that provides a themed background surface.
 * Uses semantic surface colors from the design system.
 */

import React, { useMemo } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { borderRadius as radiusTokens } from '../../theme/borders';
import { surfaceColors } from '../../theme/colors';
import { padding as paddingTokens } from '../../theme/spacing';

type SurfaceVariant = keyof typeof surfaceColors;
type PaddingKey = keyof typeof paddingTokens;
type RadiusKey = keyof typeof radiusTokens;

export interface SurfaceProps extends ViewProps {
    variant?: SurfaceVariant;
    padding?: PaddingKey;
    radius?: RadiusKey;
    children: React.ReactNode;
}

export const Surface: React.FC<SurfaceProps> = ({
    variant = 'standard',
    padding = 'm',
    radius = 'm',
    children,
    style,
    ...rest
}) => {
    const containerStyle = useMemo(
        () =>
            StyleSheet.create({
                container: {
                    backgroundColor: surfaceColors[variant],
                    padding: paddingTokens[padding],
                    borderRadius: radiusTokens[radius],
                },
            }),
        [variant, padding, radius],
    );

    return (
        <View style={[containerStyle.container, style]} {...rest}>
            {children}
        </View>
    );
};
