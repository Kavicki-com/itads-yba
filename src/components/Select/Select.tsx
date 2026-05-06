import React, { useState, useRef } from 'react';
import { Platform, Pressable, ScrollView, View, Modal, TouchableWithoutFeedback, DimensionValue } from 'react-native';
import styled, { useTheme } from 'styled-components/native';
import { Title } from '../Title';

export interface SelectOption {
    label: string;
    value: string;
}

export interface SelectProps {
    /** Label rendered above the select */
    label?: string;
    /** Current selected value */
    value?: string;
    /** Placeholder when no option is selected */
    placeholder?: string;
    /** List of options to display */
    options: SelectOption[];
    /** Callback when an option is selected */
    onSelect?: (value: string) => void;
    /** Whether the select is disabled */
    disabled?: boolean;
    /** Indicates an error state */
    error?: boolean;
    /** Supportive description or error message below the select */
    description?: string;
}

// Reuse similar structure to TextInput to maintain visual consistency
const Container = styled(View)`
    width: 100%;
    gap: ${(props: any) => props.theme.spacing.gap.xs}px;
    z-index: 10;
`;

const SelectTrigger = styled.View<{
    $focused: boolean;
    $disabled: boolean;
    $error: boolean;
    $hovered: boolean;
}>`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0 ${(props: any) => props.theme.spacing.padding.sm}px;
    height: 48px;
    border-radius: ${(props: any) => props.theme.borders.radius.m}px;
    
    background-color: ${(props: any) => {
        if (props.$disabled) return 'transparent';
        if (props.$error) return props.theme.colors.surface.errorExtraLight;
        return props.theme.colors.surface.standard;
    }};
    
    border-width: ${(props: any) => (props.$focused ? props.theme.borders.size.m : props.theme.borders.size.s)}px;
    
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

const TriggerText = styled.Text<{ $hasValue: boolean, $disabled: boolean }>`
    flex: 1;
    font-family: ${(props: any) => props.theme.typography.familyByWeight.body.regular};
    font-size: ${(props: any) => props.theme.typography.sizes.m}px;
    color: ${(props: any) => {
        if (props.$disabled) return props.theme.colors.content.disable;
        return props.$hasValue ? props.theme.colors.content.dark : '#7f7f7f';
    }};
`;

const DropdownContainer = styled.View`
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    margin-top: ${(props: any) => props.theme.spacing.gap.xs}px;
    
    background-color: ${(props: any) => props.theme.colors.surface.standard};
    border-width: 1px;
    border-color: ${(props: any) => props.theme.colors.content.primary};
    border-radius: ${(props: any) => props.theme.borders.radius.xs}px; /* 4px in figma */
    padding: ${(props: any) => props.theme.spacing.padding.s}px;
    z-index: 1000;
    elevation: 5;
    
    /* Shadow for iOS/Web */
    shadow-color: #000;
    shadow-offset: 0px 4px;
    shadow-opacity: 0.1;
    shadow-radius: 8px;
`;

const OptionContainer = styled.View<{ $isFirst: boolean }>`
    padding: 10px ${(props: any) => props.theme.spacing.padding.s}px;
    border-top-width: ${(props: any) => (props.$isFirst ? 0 : 1)}px;
    border-top-color: ${(props: any) => props.theme.colors.content.medium};
`;

const OptionText = styled.Text`
    font-family: ${(props: any) => props.theme.typography.familyByWeight.body.regular};
    font-size: ${(props: any) => props.theme.typography.sizes.m}px;
    color: ${(props: any) => props.theme.colors.content.dark};
`;

const OptionOverlay = styled.View<{ $visible: boolean }>`
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background-color: ${(props: any) => props.theme.colors.surface.hover};
    opacity: ${(props: any) => (props.$visible ? 1 : 0)};
`;

const DescriptionText = styled(Title)<{ $error?: boolean }>`
    color: ${(props: any) => (props.$error ? props.theme.colors.content.error : props.theme.colors.content.medium)};
    margin-top: ${(props: any) => props.theme.spacing.gap.xs}px;
`;

// Simple Chevron Icon manually drawn or via absolute positioning just like Figma spec
const ChevronDown = ({ color }: { color: string }) => (
    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{
            width: 10, height: 10,
            borderBottomWidth: 2, borderRightWidth: 2,
            borderColor: color,
            transform: [{ rotate: '45deg' }, { translateY: -2 }]
        }} />
    </View>
);

export const Select = ({
    label,
    value,
    placeholder = 'Selecione...',
    options = [],
    onSelect,
    disabled = false,
    error = false,
    description,
}: SelectProps) => {
    const theme = useTheme();
    const [isOpen, setIsOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef<View>(null);
    
    // Find selected option text safely
    const selectedOption = (options || []).find(opt => opt.value === value);
    const displayValue = selectedOption ? selectedOption.label : placeholder;

    const handleToggle = () => {
        if (!disabled) {
            setIsOpen(prev => !prev);
        }
    };

    const handleSelectOption = (optValue: string) => {
        setIsOpen(false);
        onSelect?.(optValue);
    };

    const triggerIconColor = disabled ? theme.colors.content.disable : theme.colors.content.dark;

    return (
        <Container ref={containerRef as any}>
            {label && (
                <Title variant="title/xs" color="dark">
                    {label}
                </Title>
            )}
            
            <Pressable
                disabled={disabled}
                onPress={handleToggle}
                {...((Platform.OS === 'web' && !disabled ? {
                    onHoverIn: () => setIsHovered(true),
                    onHoverOut: () => setIsHovered(false),
                } : {}) as any)}
            >
                <SelectTrigger
                    $focused={isOpen}
                    $disabled={disabled}
                    $error={error}
                    $hovered={isHovered}
                >
                    <TriggerText $hasValue={!!selectedOption} $disabled={disabled}>
                        {displayValue}
                    </TriggerText>
                    <ChevronDown color={triggerIconColor} />
                </SelectTrigger>
            </Pressable>

            {/* In a real RN app, a Modal might be safer to guarantee absolute positioning 
                doesn't get clipped by ScrollViews, but native absolute over z-index works fine for web/simple views */}
            {isOpen && (
                <DropdownContainer>
                    {(options || []).map((opt, index) => (
                        <OptionItem 
                            key={opt.value} 
                            option={opt} 
                            isFirst={index === 0}
                            onSelect={() => handleSelectOption(opt.value)}
                        />
                    ))}
                </DropdownContainer>
            )}
            
            {description && !isOpen && (
                <DescriptionText variant="caption/m" $error={error}>
                    {description}
                </DescriptionText>
            )}
        </Container>
    );
};

// Extracted Option item for isolated hover states
const OptionItem = ({ option, isFirst, onSelect }: { option: SelectOption, isFirst: boolean, onSelect: () => void }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
        <Pressable
            onPress={onSelect}
            {...((Platform.OS === 'web' ? {
                onHoverIn: () => setIsHovered(true),
                onHoverOut: () => setIsHovered(false),
            } : {}) as any)}
        >
            {({ pressed }) => (
                <OptionContainer $isFirst={isFirst}>
                    <OptionOverlay $visible={pressed || isHovered} />
                    <OptionText>{option.label}</OptionText>
                </OptionContainer>
            )}
        </Pressable>
    );
};
