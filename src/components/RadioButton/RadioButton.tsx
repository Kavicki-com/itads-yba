import React, { useState } from 'react';
import { Platform, Pressable } from 'react-native';
import styled from 'styled-components/native';
import { Text } from '../Text';

export interface RadioButtonProps {
    /** The value this radio button represents */
    value: string;
    /** Text label for the radio button */
    label?: string;
    /** Controlled check state. Use this when part of a RadioGroup. */
    checked?: boolean;
    /** Default state when rendered standalone */
    defaultChecked?: boolean;
    /** Callback for when this specific button is pressed */
    onPress?: (value: string) => void;
    /** Disables the interaction */
    disabled?: boolean;
    /** Optional test object */
    testID?: string;
}

const Container = styled.View<{ $disabled?: boolean }>`
    flex-direction: row;
    align-items: center;
    opacity: ${(props: any) => (props.$disabled ? 0.5 : 1)};
`;

const OuterCircle = styled.View<{ $checked: boolean }>`
    width: 24px;
    height: 24px;
    border-radius: 12px;
    border-width: ${(props: any) => props.theme.borders.size.m}px;
    border-color: ${(props: any) => (props.$checked ? props.theme.colors.surface.secondary : props.theme.colors.content.medium)};
    background-color: transparent;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    margin-right: ${(props: any) => props.theme.spacing.margin.s}px;
`;

const InnerDot = styled.View`
    width: 10px;
    height: 10px;
    border-radius: 5px;
    background-color: ${(props: any) => props.theme.colors.surface.secondary};
`;

// Same approach as Checkbox to synthesize standard web/native states without styled-component dynamic props
const HoverOverlay = styled.View.attrs({ pointerEvents: 'none' })`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: ${(props: any) => props.theme.colors.surface.hover};
`;

const PressedOverlay = styled.View.attrs({ pointerEvents: 'none' })`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.1);
`;

export const RadioButton = ({
    value,
    label,
    checked: controlledChecked,
    defaultChecked = false,
    onPress,
    disabled = false,
    testID,
}: RadioButtonProps) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const [isHovered, setIsHovered] = useState(false);

    const isChecked = controlledChecked !== undefined ? controlledChecked : internalChecked;

    const handlePress = () => {
        if (!disabled) {
            if (controlledChecked === undefined) {
                setInternalChecked(true); // Radio button activates itself when clicked standalone
            }
            onPress?.(value);
        }
    };

    return (
        <Pressable
            onPress={handlePress}
            disabled={disabled}
            testID={testID}
            accessibilityRole="radio"
            accessibilityState={{ checked: isChecked, disabled }}
            {...((Platform.OS === 'web' ? {
                onHoverIn: () => setIsHovered(true),
                onHoverOut: () => setIsHovered(false),
            } : {}) as any)}
        >
            {({ pressed }) => (
                <Container $disabled={disabled}>
                    <OuterCircle $checked={isChecked}>
                        {/* We use an explicit thick border and inner dot vs two overlapping circles to mimic standard spec */}
                        {isChecked && <InnerDot />}

                        {/* Interactive overlays pinned to the circle */}
                        {isHovered && !disabled && <HoverOverlay />}
                        {pressed && !disabled && <PressedOverlay />}
                    </OuterCircle>
                    {label && (
                        <Text variant="body/m" color="dark">
                            {label}
                        </Text>
                    )}
                </Container>
            )}
        </Pressable>
    );
};
