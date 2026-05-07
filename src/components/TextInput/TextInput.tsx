import React, { useState } from 'react';
import {
    Platform,
    TextInput as RNTextInput,
    type TextInputProps as NativeTextInputProps,
} from 'react-native';
import styled from 'styled-components/native';
import { Title } from '../Title';

export interface TextInputProps extends Omit<
    NativeTextInputProps,
    | 'style'
    | 'value'
    | 'defaultValue'
    | 'placeholder'
    | 'onChangeText'
    | 'editable'
    | 'placeholderTextColor'
    | 'onFocus'
    | 'onBlur'
> {
    /** Label rendered above the input */
    label?: string;
    /** Current value of the input */
    value?: string;
    /** Default value for uncontrolled usage */
    defaultValue?: string;
    /** Placeholder text when input is empty */
    placeholder?: string;
    /** Callback when value changes */
    onChangeText?: (text: string) => void;
    /** Whether the input is disabled */
    disabled?: boolean;
    /** Indicates an error state */
    error?: boolean;
    /** Supportive description or error message below the input */
    description?: string;
    /** Icon to render inside the input on the right side */
    icon?: React.ReactNode;
    /** Whether the text field can be edited without changing its visual enabled state */
    editable?: boolean;
    /** Placeholder color forwarded to the native input */
    placeholderTextColor?: string;
    /** Used to explicitly manage focus from outside if needed */
    onFocus?: () => void;
    /** Used to explicitly manage blur from outside if needed */
    onBlur?: () => void;
    /** Override the field background color (ignored when disabled/error) */
    backgroundColor?: string;
}

const Container = styled.View`
    width: 100%;
    gap: ${(props: any) => props.theme.spacing.gap.xs}px;
`;

const InputContainer = styled.View<{
    $focused: boolean;
    $disabled: boolean;
    $error: boolean;
    $hovered: boolean;
    $backgroundColor?: string;
}>`
    flex-direction: row;
    align-items: center;
    width: 100%;
    padding: 0 ${(props: any) => props.theme.spacing.padding.sm}px;
    height: 48px; /* Fixed height or padding to reach ~48px */
    border-radius: ${(props: any) => props.theme.borders.radius.m}px;

    background-color: ${(props: any) => {
        if (props.$disabled) return 'transparent';
        if (props.$error) return props.theme.colors.surface.errorExtraLight;
        if (props.$backgroundColor) return props.$backgroundColor;
        return props.theme.colors.surface.standard;
    }};
    
    border-width: ${(props: any) => (props.$focused ? props.theme.borders.size.m : props.theme.borders.size.s)}px;
    
    /* D5.58: default border é content.dark (#1f1f1f), não content.disable
       (#7f7f7f). Figma export do AddAddress/AccountData mostra inputs
       com border content.dark — antes parecia "cinza demais". */
    border-color: ${(props: any) => {
        if (props.$disabled) return props.theme.colors.content.disable;
        if (props.$error) return props.theme.colors.content.error;
        if (props.$focused) return props.theme.colors.content.primary;
        if (props.$hovered) return props.theme.colors.content.dark;
        return props.theme.colors.content.dark;
    }};
    
    ${(props: any) => props.$disabled && `
        opacity: 0.5;
    `}
`;

const StyledRNInput = styled(RNTextInput)`
    flex: 1;
    height: 100%;
    background-color: transparent;
    font-family: ${(props: any) => props.theme.typography.familyByWeight.body.regular};
    font-size: ${(props: any) => props.theme.typography.sizes.m}px;
    color: ${(props: any) => props.theme.colors.content.dark};
`;

const IconWrapper = styled.View`
    margin-left: ${(props: any) => props.theme.spacing.gap.xs}px;
    justify-content: center;
    align-items: center;
`;

const DescriptionText = styled(Title)<{ $error?: boolean }>`
    color: ${(props: any) => (props.$error ? props.theme.colors.content.error : props.theme.colors.content.medium)};
`;

export const TextInput = ({
    label,
    value,
    defaultValue,
    placeholder,
    onChangeText,
    disabled = false,
    error = false,
    description,
    icon,
    editable = true,
    placeholderTextColor = "#7f7f7f",
    onFocus,
    onBlur,
    backgroundColor,
    style: outerStyle,
    ...rest
}: TextInputProps & { style?: any }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const handleFocus = () => {
        if (!disabled) {
            setIsFocused(true);
            onFocus?.();
        }
    };

    const handleBlur = () => {
        setIsFocused(false);
        onBlur?.();
    };

    return (
        <Container>
            {label && (
                <Title variant="title/xs" color="dark">
                    {label}
                </Title>
            )}
            <InputContainer
                $focused={isFocused}
                $disabled={disabled}
                $error={error}
                $hovered={isHovered}
                $backgroundColor={backgroundColor}
                style={backgroundColor && !disabled && !error ? { backgroundColor } : undefined}
                {...((Platform.OS === 'web' ? {
                    onMouseEnter: () => setIsHovered(true),
                    onMouseLeave: () => setIsHovered(false),
                } : {}) as any)}
            >
                <StyledRNInput
                    {...rest as any}
                    value={value}
                    defaultValue={defaultValue}
                    placeholder={placeholder}
                    placeholderTextColor={placeholderTextColor}
                    onChangeText={onChangeText}
                    editable={editable && !disabled}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    underlineColorAndroid="transparent"
                    style={[
                        outerStyle,
                        Platform.OS === 'web'
                            ? { outlineStyle: 'none', backgroundColor: 'transparent' }
                            : { backgroundColor: 'transparent' },
                    ]}
                />
                {icon && <IconWrapper>{icon}</IconWrapper>}
            </InputContainer>
            
            {description && (
                <DescriptionText variant="caption/m" $error={error}>
                    {description}
                </DescriptionText>
            )}
        </Container>
    );
};
