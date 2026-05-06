/**
 * GhostButton
 *
 * Tertiary action button with transparent background and no border.
 * Now using Pressable for native-feeling states (pressed, disabled)
 * and supporting explicit sizes and loading states.
 */

import React, { useMemo } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, View, type PressableProps } from 'react-native';
import { useTheme } from 'styled-components/native';
import type { ButtonSize } from '../ContainedButton/ContainedButton';
import { Text } from '../Text';

export interface GhostButtonProps extends Omit<PressableProps, 'children' | 'style'> {
    label: string;
    size?: ButtonSize;
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
    loading?: boolean;
    style?: any;
}

export const GhostButton: React.FC<GhostButtonProps> = ({
    label,
    size = 'medium',
    iconLeft,
    iconRight,
    loading = false,
    disabled = false,
    style: customStyle,
    ...rest
}) => {
    const theme = useTheme();
    const [isHovered, setIsHovered] = React.useState(false);

    // O botão fica inativo se estiver disabled OU loading
    const isInteractable = !disabled && !loading;

    const styles = useMemo(() => {
        const getPadding = () => {
            switch (size) {
                case 'small': return { paddingVertical: theme.spacing.padding.s, paddingHorizontal: theme.spacing.padding.sm };
                case 'large': return { paddingVertical: theme.spacing.padding.m, paddingHorizontal: theme.spacing.padding.l };
                case 'medium':
                default:
                    return { paddingVertical: theme.spacing.padding.sm, paddingHorizontal: theme.spacing.padding.m };
            }
        };

        const getGap = () => {
            switch (size) {
                case 'small': return theme.spacing.gap.xs;
                case 'large': return theme.spacing.gap.sm;
                case 'medium':
                default: return theme.spacing.gap.s;
            }
        };

        const paddingStyles = getPadding();

        return StyleSheet.create({
            baseContainer: {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: theme.borders.radius.l,
                gap: getGap(),
                ...paddingStyles,
                overflow: 'hidden',
                backgroundColor: 'transparent',
            },
            overlay: {
                ...StyleSheet.absoluteFillObject,
                backgroundColor: 'transparent',
            },
            hoverOverlay: {
                backgroundColor: 'rgba(42, 97, 61, 0.08)', // primary color com 8% opacity
            },
            pressedOverlay: {
                backgroundColor: 'rgba(42, 97, 61, 0.16)', // primary color com 16% opacity
            },
        });
    }, [theme, size]);

    const labelVariant = useMemo(() => {
        if (size === 'small') return 'label/s';
        if (size === 'large') return 'label/l';
        // D5.82: medium GhostButtons render with body/m-bold (Inter Bold 14,
        // weight 700) per Figma comp specs verified across "Ver Detalhes"
        // (BuyerOrders OrderCard) and "Fechar" (PrivacyPolicy modal). Was
        // label/m (Inter Medium 14, weight 500) which fell short of the
        // bold weight Figma uses for these tertiary actions.
        return 'body/m-bold';
    }, [size]);

    // Cor do conteúdo independe do estado de loading, só do disabled explícito
    const contentColor = disabled ? theme.colors.surface.primaryLight : theme.colors.surface.primary;

    const renderIcon = (icon: React.ReactNode) => {
        if (React.isValidElement(icon)) {
            return React.cloneElement(icon, {
                color: (icon.props as any).color || contentColor,
                size: (icon.props as any).size || (size === 'small' ? 16 : size === 'large' ? 24 : 20),
            } as any);
        }
        return icon;
    };

    return (
        <Pressable
            disabled={!isInteractable}
            {...((Platform.OS === 'web' ? {
                onHoverIn: () => setIsHovered(true),
                onHoverOut: () => setIsHovered(false),
            } : {}) as any)}
            style={({ pressed }) => [
                styles.baseContainer,
                customStyle,
            ]}
            {...rest}
        >
            {({ pressed }) => (
                <>
                    {/* Overlays de Estado Absolutos */}
                    {isInteractable && isHovered && !pressed && <View style={[styles.overlay, styles.hoverOverlay]} />}
                    {isInteractable && pressed && <View style={[styles.overlay, styles.pressedOverlay]} />}

                    {/* Conteúdo */}
                    {loading ? (
                        <ActivityIndicator color={contentColor} />
                    ) : (
                        <>
                            {renderIcon(iconLeft)}
                            <Text variant={labelVariant} color={contentColor}>
                                {label}
                            </Text>
                            {renderIcon(iconRight)}
                        </>
                    )}
                </>
            )}
        </Pressable>
    );
};
