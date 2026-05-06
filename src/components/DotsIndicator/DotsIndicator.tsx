import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import styled from 'styled-components/native';

export interface DotsIndicatorProps {
    /** Total number of dots to render */
    total: number;
    /** Zero-based active dot index */
    active?: number;
    /** Dot diameter in pixels */
    size?: number;
    /** Space between dots in pixels */
    gap?: number;
    /** Active dot fill color */
    activeColor?: string;
    /** Inactive dot fill color */
    inactiveColor?: string;
    /** Optional handler that makes dots pressable */
    onDotPress?: (index: number) => void;
    /** Optional style override for the container */
    style?: StyleProp<ViewStyle>;
    /** ID for automated testing */
    testID?: string;
}

const Container = styled.View<{ $gap: number }>`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: ${(props: any) => props.$gap}px;
`;

const Dot = styled.View<{
    $active: boolean;
    $activeColor?: string;
    $inactiveColor?: string;
    $size: number;
}>`
    width: ${(props: any) => props.$size}px;
    height: ${(props: any) => props.$size}px;
    border-radius: ${(props: any) => props.$size / 2}px;
    background-color: ${(props: any) =>
        props.$active
            ? props.$activeColor ?? props.theme.colors.surface.primary
            : props.$inactiveColor ?? props.theme.colors.surface.grey};
`;

export function DotsIndicator({
    active = 0,
    activeColor,
    gap = 6,
    inactiveColor,
    onDotPress,
    size = 8,
    style,
    testID,
    total,
}: DotsIndicatorProps) {
    const count = Math.max(0, Math.floor(total));
    const activeIndex = count > 0 ? Math.min(count - 1, Math.max(0, active)) : -1;

    return (
        <Container $gap={gap} style={style} testID={testID}>
            {Array.from({ length: count }, (_, index) => {
                const isActive = index === activeIndex;
                const dot = (
                    <Dot
                        $active={isActive}
                        $activeColor={activeColor}
                        $inactiveColor={inactiveColor}
                        $size={size}
                        testID={testID ? `${testID}-dot-${index}` : undefined}
                    />
                );

                if (!onDotPress) {
                    return React.cloneElement(dot, { key: index });
                }

                return (
                    <PressableDot
                        accessibilityRole="button"
                        accessibilityState={{ selected: isActive }}
                        key={index}
                        onPress={() => onDotPress(index)}
                    >
                        {dot}
                    </PressableDot>
                );
            })}
        </Container>
    );
}

const PressableDot = styled.Pressable`
    align-items: center;
    justify-content: center;
`;
