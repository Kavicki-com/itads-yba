import React, { useState } from 'react';
import { Platform, Pressable } from 'react-native';
import styled, { useTheme } from 'styled-components/native';

export interface ChipProps {
    /** The label text of the chip */
    label: string;
    /** Current state of the chip */
    state?: 'default' | 'active' | 'disable';
    /** Styling variant */
    variant?: 'default' | 'filter';
    /** Callback when the chip is pressed */
    onPress?: () => void;
}

const ChipContainer = styled.View<{
    $state: 'default' | 'active' | 'disable';
    $variant: 'default' | 'filter';
}>`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding: ${(props: any) => props.theme.spacing.padding.xs}px ${(props: any) => props.theme.spacing.padding.sm}px;
    border-radius: ${(props: any) => props.theme.borders.radius.l}px; /* 16px */
    border-width: 1px;
    overflow: hidden;
    
    border-color: ${(props: any) => {
        if (props.$state === 'disable') return props.theme.colors.content.disable;
        if (props.$variant === 'filter') return '#2a613d';
        return props.theme.colors.content.primary;
    }};
    
    background-color: ${(props: any) => {
        if (props.$state === 'active') return props.theme.colors.surface.infoExtraLight;
        return 'transparent';
    }};
`;

const ChipText = styled.Text<{
    $state: 'default' | 'active' | 'disable';
    $variant: 'default' | 'filter';
}>`
    font-family: ${(props: any) => props.theme.typography.familyByWeight.body.medium};
    font-size: ${(props: any) => props.theme.typography.sizes.sm}px; /* 12px */
    font-weight: ${(props: any) => props.theme.typography.weights.medium}; /* 500 */
    color: ${(props: any) => {
        if (props.$state === 'disable') return props.theme.colors.content.disable;
        if (props.$variant === 'filter') return '#2a613d';
        return props.theme.colors.content.primary;
    }};
`;

const Overlay = styled.View<{ $visible: boolean }>`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.05);
    opacity: ${(props: any) => (props.$visible ? 1 : 0)};
`;

export const Chip = ({
    label,
    state = 'default',
    variant = 'default',
    onPress,
}: ChipProps) => {
    const isDisable = state === 'disable';
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Pressable
            disabled={isDisable}
            onPress={onPress}
            {...((Platform.OS === 'web' && !isDisable ? {
                onHoverIn: () => setIsHovered(true),
                onHoverOut: () => setIsHovered(false),
            } : {}) as any)}
            style={{ alignSelf: 'flex-start' }}
        >
            {({ pressed }) => (
                <ChipContainer $state={state} $variant={variant}>
                    <ChipText $state={state} $variant={variant}>{label}</ChipText>
                    {/* Visual overlay for hover/press states */}
                    {!isDisable && <Overlay $visible={pressed || isHovered} />}
                </ChipContainer>
            )}
        </Pressable>
    );
};
