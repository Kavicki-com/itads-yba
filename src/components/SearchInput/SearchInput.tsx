import React, { useState } from 'react';
import { Platform, Pressable, View } from 'react-native';
import styled, { useTheme } from 'styled-components/native';
import { Feather } from '@expo/vector-icons';
import { TextInput, TextInputProps } from '../TextInput';

export interface SearchInputProps extends Omit<TextInputProps, 'icon'> {
    /** 
     * Callback when the clear (X) button is pressed. 
     * If using as a controlled component, use this to clear the state.
     */
    onClear?: () => void;
}

const IconButtonContainer = styled.View`
    width: 24px;
    height: 24px;
    border-radius: 12px;
    align-items: center;
    justify-content: center;
    overflow: hidden;
`;

const Overlay = styled.View<{ $visible: boolean }>`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.08); /* theme.colors.surface.hover */
    opacity: ${(props: any) => (props.$visible ? 1 : 0)};
`;

export const SearchInput = ({
    value,
    onChangeText,
    onClear,
    disabled = false,
    ...rest
}: SearchInputProps) => {
    const theme = useTheme();
    const [isHovered, setIsHovered] = useState(false);
    
    // Derived state determining if we show the clear button instead of search icon
    const hasText = value !== undefined && value.length > 0;

    const handleClear = () => {
        if (!disabled) {
            onChangeText?.('');
            onClear?.();
        }
    };

    const iconColor = disabled ? theme.colors.content.disable : theme.colors.content.dark;

    const renderIcon = () => {
        if (hasText) {
            return (
                <Pressable
                    disabled={disabled}
                    onPress={handleClear}
                    {...((Platform.OS === 'web' && !disabled ? {
                        onHoverIn: () => setIsHovered(true),
                        onHoverOut: () => setIsHovered(false),
                    } : {}) as any)}
                >
                    {({ pressed }) => (
                        <IconButtonContainer>
                            {!disabled && <Overlay $visible={pressed || isHovered} />}
                            <Feather name="x" size={16} color={iconColor} />
                        </IconButtonContainer>
                    )}
                </Pressable>
            );
        }

        // Default Search Icon
        return (
            <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                <Feather name="search" size={16} color={iconColor} />
            </View>
        );
    };

    return (
        <TextInput
            value={value}
            onChangeText={onChangeText}
            disabled={disabled}
            icon={renderIcon()}
            {...rest}
        />
    );
};
