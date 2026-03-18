import React, { useMemo } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { useTheme } from 'styled-components/native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '../Text';
import { ContainedButton } from '../ContainedButton';
import { GhostButton } from '../GhostButton';

export type ModalVariant = 'success' | 'error';

export interface ModalProps extends Omit<ViewProps, 'children'> {
    /** Variante do modal (sucesso ou erro) */
    variant?: ModalVariant;
    /** Título em destaque */
    title: string;
    /** Texto descritivo central */
    description: string;
    /** Texto do botão principal (confirmação) */
    confirmLabel?: string;
    /** Texto do botão secundário (cancelamento, apenas na variante error) */
    cancelLabel?: string;
    /** Callback disparado ao clicar no botão confirmar */
    onConfirm?: () => void;
    /** Callback disparado ao clicar no botão cancelar */
    onCancel?: () => void;
    /** Estado de carregamento do botão principal */
    loading?: boolean;
}

/**
 * Ícone Trash (para Erro)
 */
const DeleteIcon = ({ color }: { color: string }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <Path 
            d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" 
            fill={color} 
        />
    </Svg>
);

/**
 * Ícone CheckCircle (para Sucesso)
 */
const SuccessIcon = ({ color }: { color: string }) => (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <Path 
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" 
            fill={color} 
        />
    </Svg>
);

/**
 * Modal (Feedback Card)
 * 
 * Componente de dialog/alerta para feedbacks informativos ou de confirmação.
 * Segue o padrão visual de elevação alta (elevation-lg) e tipografia semântica.
 */
export const Modal: React.FC<ModalProps> = ({
    variant = 'error',
    title,
    description,
    confirmLabel = 'Sim',
    cancelLabel = 'Não',
    onConfirm,
    onCancel,
    loading = false,
    style,
    ...rest
}) => {
    const theme = useTheme();
    const isError = variant === 'error';

    const styles = useMemo(() => StyleSheet.create({
        container: {
            backgroundColor: theme.colors.surface.standard, // #fafafa
            width: 259,
            padding: theme.spacing.padding.m, // 16px
            borderRadius: theme.borders.radius.l, // 16px
            alignItems: 'center',
            gap: 20,
            
            // Elevation LG (High-end shadows)
            shadowColor: '#1d1d1d',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.16,
            shadowRadius: 16,
            elevation: 4,
        },
        iconWrapper: {
            width: 24,
            height: 24,
            justifyContent: 'center',
            alignItems: 'center',
        },
        title: {
            color: isError ? theme.colors.content.error : theme.colors.content.success,
            textAlign: 'center',
            width: '100%',
        },
        description: {
            color: theme.colors.content.dark, // #1f1f1f
            textAlign: 'center',
            lineHeight: 18,
        },
        buttonContainer: {
            flexDirection: isError ? 'column' : 'row',
            width: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            gap: isError ? theme.spacing.gap.s : 0,
        },
        buttonWrapper: {
            // No modo erro, os botões empilham para dar mais espaço ao texto (ex: "Tentar Novamente")
            width: '100%',
        }
    }), [theme, variant, isError]);

    return (
        <View style={[styles.container, style]} {...rest}>
            <View style={styles.iconWrapper}>
                {isError ? (
                    <DeleteIcon color={theme.colors.content.error} />
                ) : (
                    <SuccessIcon color={theme.colors.content.success} />
                )}
            </View>

            <Text variant="title/xs" style={styles.title}>
                {title}
            </Text>

            <Text variant="body/s" style={styles.description}>
                {description}
            </Text>

            <View style={styles.buttonContainer}>
                <View style={styles.buttonWrapper}>
                    <ContainedButton 
                        label={confirmLabel} 
                        onPress={onConfirm}
                        loading={loading}
                        style={{ width: '100%' }} // Garante que o botão preencha o wrapper
                    />
                </View>
                
                {isError && (
                    <View style={styles.buttonWrapper}>
                        <GhostButton 
                            label={cancelLabel}
                            onPress={onCancel}
                            style={{ width: '100%' }}
                        />
                    </View>
                )}
            </View>
        </View>
    );
};
