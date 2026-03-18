import React, { useState, useCallback, useMemo } from 'react';
import { 
    StyleSheet, 
    View, 
    Pressable, 
    LayoutAnimation, 
    Platform, 
    UIManager,
    type PressableProps,
} from 'react-native';
import { useTheme } from 'styled-components/native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../Text';

// Habilita animações de layout no Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export type AccordionIconPosition = 'left' | 'right';

export interface AccordionProps extends Omit<PressableProps, 'children' | 'onPress' | 'style'> {
    /** Título exibido no cabeçalho */
    title: string;
    /** Conteúdo a ser exibido quando expandido */
    children: React.ReactNode;
    /** Estado controlado da expansão */
    expanded?: boolean;
    /** Estado inicial (não controlado) */
    defaultExpanded?: boolean;
    /** Callback disparado ao alternar o estado */
    onToggle?: (expanded: boolean) => void;
    /** Ícone customizado para o lado esquerdo */
    leftIcon?: React.ReactNode;
    /** Ícone customizado para o lado direito */
    rightIcon?: React.ReactNode;
    /** Posição do ícone padrão (chevron) quando nenhum ícone customizado é passado. Padrão: 'right' */
    iconPosition?: AccordionIconPosition;
    /** Estilo customizado para o container */
    style?: any;
    /** Estilo customizado para o texto do título */
    titleStyle?: any;
}

/**
 * Ícone de Chevron padrão (Material-like keyboard_arrow_down)
 */
const Chevron = ({ expanded, color, size = 24 }: { expanded: boolean; color: string; size?: number }) => (
    <View style={{ transform: [{ rotate: expanded ? '0deg' : '180deg' }] }}>
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path 
                d="M7.41 8.59L12 13.17L16.59 8.59L18 10L12 16L6 10L7.41 8.59Z" 
                fill={color} 
            />
        </Svg>
    </View>
);

/**
 * Accordion
 * 
 * Componente de painel expansível com suporte a ícones, animação de layout
 * e feedback visual de interação seguindo os padrões do Design System.
 */
export const Accordion: React.FC<AccordionProps> = ({
    title,
    children,
    expanded: controlledExpanded,
    defaultExpanded = false,
    onToggle,
    leftIcon,
    rightIcon,
    iconPosition = 'right',
    style,
    titleStyle,
    disabled = false,
    ...rest
}) => {
    const theme = useTheme();
    const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
    const [isHovered, setIsHovered] = useState(false);
    
    const isExpanded = controlledExpanded !== undefined ? controlledExpanded : internalExpanded;

    const handleToggle = useCallback(() => {
        if (disabled) return;

        const nextState = !isExpanded;
        
        // Ativa animação fluida de abertura/fechamento
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        
        if (controlledExpanded === undefined) {
            setInternalExpanded(nextState);
        }
        
        if (onToggle) {
            onToggle(nextState);
        }
    }, [isExpanded, controlledExpanded, onToggle, disabled]);

    const styles = useMemo(() => StyleSheet.create({
        container: {
            width: '100%',
            borderRadius: theme.borders.radius.xs, // 4px
            overflow: 'hidden',
        },
        header: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: theme.spacing.padding.s, // 8px
            paddingVertical: theme.spacing.padding.xs, // 4px
            backgroundColor: theme.colors.surface.standard, // #fafafa
            minHeight: 40,
            gap: 14,
            position: 'relative',
        },
        title: {
            flex: 1,
            color: theme.colors.content.primary, // #2a613d
        },
        contentContainer: {
            backgroundColor: theme.colors.surface.standard,
            padding: theme.spacing.padding.s, // 8px
        },
        iconWrapper: {
            width: 24,
            height: 24,
            justifyContent: 'center',
            alignItems: 'center',
        },
        overlay: {
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'transparent',
        },
        hoverOverlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.04)',
        },
        pressedOverlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.08)',
        }
    }), [theme]);

    // Lógica de Ícones: Mostra apenas um por padrão, a menos que ambos sejam passados manualmente
    const showLeft = useMemo(() => {
        if (leftIcon) return true;
        if (rightIcon) return false;
        return iconPosition === 'left';
    }, [leftIcon, rightIcon, iconPosition]);

    const showRight = useMemo(() => {
        if (rightIcon) return true;
        if (leftIcon) return false;
        return iconPosition === 'right';
    }, [leftIcon, rightIcon, iconPosition]);

    return (
        <View style={[styles.container, style]}>
            <Pressable 
                onPress={handleToggle}
                disabled={disabled}
                {...((Platform.OS === 'web' ? {
                    onHoverIn: () => setIsHovered(true),
                    onHoverOut: () => setIsHovered(false),
                } : {}) as any)}
                style={styles.header}
                {...rest}
            >
                {({ pressed }) => (
                    <>
                        {/* Overlays de feedback visual */}
                        {!disabled && isHovered && !pressed && <View style={[styles.overlay, styles.hoverOverlay]} />}
                        {!disabled && pressed && <View style={[styles.overlay, styles.pressedOverlay]} />}

                        {showLeft && (
                            <View style={styles.iconWrapper}>
                                {leftIcon || <Chevron expanded={isExpanded} color={theme.colors.content.primary} />}
                            </View>
                        )}

                        <Text 
                            variant="body/m" 
                            style={[styles.title, titleStyle]} 
                            numberOfLines={1}
                        >
                            {title}
                        </Text>

                        {showRight && (
                            <View style={styles.iconWrapper}>
                                {rightIcon || <Chevron expanded={isExpanded} color={theme.colors.content.primary} />}
                            </View>
                        )}
                    </>
                )}
            </Pressable>

            {isExpanded && (
                <View style={styles.contentContainer}>
                    {typeof children === 'string' ? (
                        <Text variant="body/s" color={theme.colors.content.medium}>
                            {children}
                        </Text>
                    ) : (
                        children
                    )}
                </View>
            )}
        </View>
    );
};
