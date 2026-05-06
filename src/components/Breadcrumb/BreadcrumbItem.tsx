import React from 'react';
import { Pressable, View } from 'react-native';
import styled, { useTheme } from 'styled-components/native';
import { Feather } from '@expo/vector-icons';

export interface BreadcrumbItemProps {
    /** The text label for the breadcrumb item */
    label: string;
    /** Whether the item is disabled or active (usually current page is disabled/active) */
    state?: 'default' | 'disable';
    /** Whether this is the last item in the breadcrumb (hides the separator) */
    isLast?: boolean;
    /** Callback when the breadcrumb item is pressed */
    onPress?: () => void;
}

const Container = styled.View`
    flex-direction: row;
    align-items: center;
    gap: ${(props: any) => props.theme.spacing.gap.xs}px;
`;

const LabelText = styled.Text<{ $state: 'default' | 'disable' }>`
    font-family: ${(props: any) => props.theme.typography.familyByWeight.body.regular};
    font-size: ${(props: any) => props.theme.typography.sizes.m}px;
    font-weight: ${(props: any) => props.theme.typography.weights.regular};
    color: ${(props: any) => 
        props.$state === 'disable' 
            ? props.theme.colors.content.disable 
            : props.theme.colors.content.dark};
`;

const SeparatorContainer = styled.View`
    width: 24px;
    height: 24px;
    align-items: center;
    justify-content: center;
`;

export const BreadcrumbItem = ({
    label,
    state = 'default',
    isLast = false,
    onPress,
}: BreadcrumbItemProps) => {
    const theme = useTheme();
    const isDisable = state === 'disable';

    // The icon color in figma changes based on the state.
    // If it's disabled, the arrow is also disabled color.
    // If it's default, the arrow uses a specific color. Let's assume content.primary or a generic secondary/orange based on the image.
    // In Figma, the active arrow is orange (theme.colors.content.secondary).
    const iconColor = isDisable 
        ? theme.colors.content.disable 
        : theme.colors.content.secondary; // Usually #e97700 or primary depending on token

    return (
        <Pressable 
            disabled={isDisable} 
            onPress={onPress}
            style={({ pressed }) => ({
                opacity: pressed && !isDisable ? 0.7 : 1,
            })}
        >
            <Container>
                <LabelText $state={state}>{label}</LabelText>
                
                {!isLast && (
                    <SeparatorContainer>
                        <Feather name="chevron-right" size={16} color={iconColor} />
                    </SeparatorContainer>
                )}
            </Container>
        </Pressable>
    );
};
