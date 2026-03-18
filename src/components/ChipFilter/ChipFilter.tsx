import React, { useState } from 'react';
import { Platform, Pressable } from 'react-native';
import styled, { useTheme } from 'styled-components/native';

export interface ChipFilterProps {
    /** The label text of the chip */
    label: string;
    /** Current state of the chip */
    state?: 'default' | 'active' | 'disable';
    /** Callback when the chip is pressed */
    onPress?: () => void;
}

const ChipContainer = styled.View<{
    $state: 'default' | 'active' | 'disable';
}>`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding: ${(props: any) => props.theme?.spacing?.padding?.xs || 4}px ${(props: any) => props.theme?.spacing?.padding?.sm || 12}px;
    border-radius: ${(props: any) => props.theme?.borders?.radius?.l || 16}px;
    border-width: 1px;
    overflow: hidden;

    border-color: ${(props: any) => {
        if (props.$state === 'disable') return props.theme?.colors?.content?.disable || '#c4c4c4';
        return '#2a613d'; // Green border specific to ChipFilter
    }};

    background-color: ${(props: any) => {
        if (props.$state === 'active') return props.theme?.colors?.surface?.infoExtraLight || '#e2f4f8';
        return 'transparent';
    }};
`;

const ChipText = styled.Text<{
    $state: 'default' | 'active' | 'disable';
}>`
    font-family: ${(props: any) => props.theme?.typography?.families?.body || 'Inter_500Medium'};
    font-size: ${(props: any) => props.theme?.typography?.sizes?.sm || 12}px;
    font-weight: ${(props: any) => props.theme?.typography?.weights?.medium || '500'};
    color: ${(props: any) => {
        if (props.$state === 'disable') return props.theme?.colors?.content?.disable || '#c4c4c4';
        return '#2a613d'; // Green text specific to ChipFilter
    }};
`;

const Overlay = styled.View<{ $visible: boolean }>`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.05); /* Soft overlay on hover/press */
    opacity: ${(props: any) => (props.$visible ? 1 : 0)};
`;

export const ChipFilter = ({
    label,
    state = 'default',
    onPress,
}: ChipFilterProps) => {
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
                <ChipContainer $state={state}>
                    <ChipText $state={state}>{label}</ChipText>
                    {/* Visual overlay for hover/press states */}
                    {!isDisable && <Overlay $visible={pressed || isHovered} />}
                </ChipContainer>
            )}
        </Pressable>
    );
};
