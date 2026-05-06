/**
 * ContainedButton
 *
 * Primary action button with solid background.
 * Now using Pressable for native-feeling states (pressed, disabled)
 * and supporting explicit sizes and loading states.
 */

import React, { useMemo } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, View, type PressableProps } from 'react-native';
import { useTheme } from 'styled-components/native';
import { Text } from '../Text';

export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonShape = 'rounded' | 'pill';

export interface ContainedButtonProps extends Omit<PressableProps, 'children' | 'style'> {
    label?: string;
    size?: ButtonSize;
    shape?: ButtonShape;
    iconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
    loading?: boolean;
    style?: any; // For custom layout overrides
}

export const ContainedButton: React.FC<ContainedButtonProps> = ({
    label,
    size = 'medium',
    shape = 'rounded',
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
    const hasLabel = typeof label === 'string' && label.length > 0;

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
        const borderRadius = shape === 'pill'
            ? theme.borders.radius.pill
            : theme.borders.radius.l;

        return StyleSheet.create({
            baseContainer: {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius,
                gap: getGap(),
                ...paddingStyles,
                overflow: 'hidden', // Para garantir que o overlay não passe do border radius
            },
            defaultContainer: {
                backgroundColor: theme.colors.surface.primary,
                shadowColor: '#1d1d1d',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.16,
                shadowRadius: 16,
                elevation: 4,
            },
            disabledContainer: {
                backgroundColor: theme.colors.surface.primaryLight,
            },
            pressedContainer: {
                // Retira a sombra no clique para dar o efeito de afundar (inner shadow visual)
                shadowColor: 'transparent',
                elevation: 0,
            },
            overlay: {
                ...StyleSheet.absoluteFillObject,
                backgroundColor: 'transparent',
            },
            hoverOverlay: {
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
            },
            pressedOverlay: {
                backgroundColor: 'rgba(0, 0, 0, 0.15)',
            }
        });
    }, [theme, size, shape]);

    const labelVariant = useMemo(() => {
        if (size === 'small') return 'label/s';
        if (size === 'large') return 'label/l';
        return 'label/m';
    }, [size]);

    // Cor do texto/spinner - branco se ativo, verde escuro (primary) se disabled para dar contraste no verde claro
    const contentColor = disabled ? theme.colors.content.primary : theme.colors.content.light;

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
                disabled ? styles.disabledContainer : styles.defaultContainer,
                pressed && isInteractable && styles.pressedContainer,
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
                            {hasLabel && (
                                <Text variant={labelVariant} color={contentColor}>
                                    {label}
                                </Text>
                            )}
                            {renderIcon(iconRight)}
                        </>
                    )}
                </>
            )}
        </Pressable>
    );
};
