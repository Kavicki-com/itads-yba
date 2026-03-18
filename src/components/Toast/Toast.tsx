import { Feather } from '@expo/vector-icons';
import React from 'react';
import { View, Pressable, Text } from 'react-native';
import styled, { useTheme } from 'styled-components/native';
import { Title } from '../Title';

export interface ToastProps {
    /** The alert variant status */
    variant?: 'error' | 'success' | 'warning';
    /** The title text of the toast */
    title: string;
    /** The body description of the toast */
    description?: string;
    /** Callback when the X (close) icon is pressed */
    onClose?: () => void;
}

const Container = styled.View<{ $bg: string }>`
    flex-direction: row;
    align-items: center;
    background-color: ${(props: any) => props.$bg};
    padding: ${(props: any) => props.theme.spacing?.sizes?.s || 8}px;
    border-radius: ${(props: any) => props.theme.borders?.radius?.s || 8}px;
    gap: ${(props: any) => props.theme.spacing?.sizes?.s || 8}px;
`;

const ContentColumn = styled.View`
    flex: 1;
    flex-direction: col;
    gap: ${(props: any) => props.theme.spacing?.sizes?.xs || 4}px;
    align-items: flex-start;
`;

export const Toast = ({
    variant = 'error',
    title,
    description,
    onClose,
}: ToastProps) => {
    const theme = useTheme();

    // Map variant to appropriate styling configs as specified by Figma
    const getVariantStyles = () => {
        switch (variant) {
            case 'success':
                return {
                    bg: theme?.colors?.surface?.successLight || '#b7e9a4',
                    icon: 'check-circle' as const,
                    iconColor: theme?.colors?.content?.success || '#008000',
                };
            case 'warning':
                return {
                    bg: theme?.colors?.surface?.warningLight || '#f9c87e',
                    icon: 'alert-triangle' as const,
                    iconColor: theme?.colors?.content?.warning || '#e97700',
                };
            case 'error':
            default:
                return {
                    bg: theme?.colors?.surface?.errorLight || '#fab3bd',
                    icon: 'alert-circle' as const,
                    iconColor: theme?.colors?.content?.error || '#d90000',
                };
        }
    };

    const styles = getVariantStyles();

    return (
        <Container $bg={styles.bg}>
            <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                <Feather name={styles.icon} size={20} color={styles.iconColor} />
            </View>

            <ContentColumn>
                <Title variant="title/s" style={{ color: theme?.colors?.content?.dark || '#1f1f1f' }}>
                    {title}
                </Title>
                {!!description && (
                    <Text style={{ fontFamily: 'Inter_400Regular', color: theme?.colors?.content?.dark || '#1f1f1f', fontSize: 12 }}>
                        {description}
                    </Text>
                )}
            </ContentColumn>

            <Pressable
                onPress={onClose}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                style={({ pressed }) => ({
                    opacity: pressed ? 0.6 : 1,
                    width: 24,
                    height: 24,
                    alignItems: 'center',
                    justifyContent: 'center',
                })}
            >
                <Feather name="x" size={16} color={theme?.colors?.content?.dark || '#1f1f1f'} />
            </Pressable>
        </Container>
    );
};
