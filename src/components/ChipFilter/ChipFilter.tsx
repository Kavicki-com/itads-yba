import React, { useState } from 'react';
import { Platform, Pressable } from 'react-native';
import styled from 'styled-components/native';

export interface ChipFilterProps {
    /** The label text of the chip */
    label: string;
    /** Current state of the chip */
    state?: 'default' | 'active' | 'disable';
    /** Multiplies the chip geometry when a normalized Figma frame is compared at a wider viewport */
    layoutScale?: number;
    /** Optional vertical padding token override, before layoutScale is applied */
    paddingY?: number;
    /** Optional text line-height token override, before layoutScale is applied */
    textLineHeight?: number;
    /** Test id used by app-level visual fidelity harnesses */
    testID?: string;
    /** Callback when the chip is pressed */
    onPress?: () => void;
}

function scaleToken(value: number, scale: number) {
    return value * scale;
}

const ChipContainer = styled.View<{
    $state: 'default' | 'active' | 'disable';
    $layoutScale: number;
    $paddingY?: number;
}>`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    padding: ${(props: any) => scaleToken(props.$paddingY ?? props.theme?.spacing?.padding?.xs ?? 4, props.$layoutScale)}px ${(props: any) => scaleToken(props.theme?.spacing?.padding?.sm || 12, props.$layoutScale)}px;
    border-radius: ${(props: any) => scaleToken(props.theme?.borders?.radius?.l || 16, props.$layoutScale)}px;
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
    $layoutScale: number;
    $textLineHeight?: number;
}>`
    font-family: ${(props: any) => props.theme?.typography?.familyByWeight?.body?.medium || 'Inter_500Medium'};
    font-size: ${(props: any) => scaleToken(props.theme?.typography?.sizes?.sm || 12, props.$layoutScale)}px;
    line-height: ${(props: any) => props.$textLineHeight === undefined ? 'normal' : `${scaleToken(props.$textLineHeight, props.$layoutScale)}px`};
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
    layoutScale = 1,
    paddingY,
    testID,
    textLineHeight,
    onPress,
}: ChipFilterProps) => {
    const isDisable = state === 'disable';
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Pressable
            disabled={isDisable}
            onPress={onPress}
            testID={testID}
            {...((Platform.OS === 'web' && !isDisable ? {
                onHoverIn: () => setIsHovered(true),
                onHoverOut: () => setIsHovered(false),
            } : {}) as any)}
            style={{ alignSelf: 'flex-start' }}
        >
            {({ pressed }) => (
                <ChipContainer $layoutScale={layoutScale} $paddingY={paddingY} $state={state}>
                    <ChipText $layoutScale={layoutScale} $state={state} $textLineHeight={textLineHeight}>{label}</ChipText>
                    {/* Visual overlay for hover/press states */}
                    {!isDisable && <Overlay $visible={pressed || isHovered} />}
                </ChipContainer>
            )}
        </Pressable>
    );
};
