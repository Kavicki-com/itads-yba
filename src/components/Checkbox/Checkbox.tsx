import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Platform, Pressable } from 'react-native';
import styled from 'styled-components/native';
import { Text } from '../Text';

export interface CheckboxProps {
    /** 
     * Is the checkbox checked?
     * Supports controlled and uncontrolled usage (if omitted).
     */
    checked?: boolean;
    /** Defaults to false if no `checked` prop is provided */
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    /** Optional testID for testing */
    testID?: string;
}

const Container = styled.View<{ $disabled?: boolean }>`
    flex-direction: row;
    align-items: center;
    opacity: ${(props: any) => (props.$disabled ? 0.5 : 1)};
`;

const Box = styled.View<{ $checked: boolean }>`
    width: 24px;
    height: 24px;
    border-radius: ${(props: any) => props.theme.borders.radius.xs}px;
    border-width: ${(props: any) => (props.$checked ? 0 : props.theme.borders.size.m)}px;
    border-color: ${(props: any) => props.theme.colors.content.medium};
    background-color: ${(props: any) => (props.$checked ? props.theme.colors.surface.secondary : 'transparent')};
    align-items: center;
    justify-content: center;
    overflow: hidden;
    margin-right: ${(props: any) => props.theme.spacing.margin.s}px;
`;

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

export const Checkbox = ({
    checked: controlledChecked,
    defaultChecked = false,
    onChange,
    label,
    disabled = false,
    testID,
}: CheckboxProps) => {
    // Uncontrolled state (only used if controlledChecked is undefined)
    const [internalChecked, setInternalChecked] = useState(defaultChecked);

    // Interaction states
    const [isHovered, setIsHovered] = useState(false);

    const isChecked = controlledChecked !== undefined ? controlledChecked : internalChecked;

    const handlePress = () => {
        if (disabled) return;

        const newValue = !isChecked;
        if (controlledChecked === undefined) {
            setInternalChecked(newValue);
        }
        onChange?.(newValue);
    };

    return (
        <Pressable
            onPress={handlePress}
            disabled={disabled}
            testID={testID}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: isChecked, disabled }}
            {...((Platform.OS === 'web' ? {
                onHoverIn: () => setIsHovered(true),
                onHoverOut: () => setIsHovered(false),
            } : {}) as any)}
        >
            {({ pressed }) => (
                <Container $disabled={disabled}>
                    <Box $checked={isChecked}>
                        {isChecked && (
                            <Feather name="check" size={16} color="#ffffff" pointerEvents="none" />
                        )}
                        {/* Interaction Overlays injected into the Checkbox box */}
                        {isHovered && !disabled && <HoverOverlay />}
                        {pressed && !disabled && <PressedOverlay />}
                        {/* Global press overlay over the whole component on native if desired could be here */}
                    </Box>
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
