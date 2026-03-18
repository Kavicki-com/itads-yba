import React, { useState } from 'react';
import styled from 'styled-components/native';
import { RadioButton } from './RadioButton';

export interface RadioGroupOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export interface RadioGroupProps {
    options: RadioGroupOption[];
    /** Controlled selected value */
    value?: string;
    /** Default uncontrolled value */
    defaultValue?: string;
    onChange?: (value: string) => void;
    direction?: 'row' | 'column';
    disabled?: boolean;
}

const GroupContainer = styled.View<{ $direction: 'row' | 'column' }>`
    flex-direction: ${(props: any) => props.$direction};
    gap: ${(props: any) => props.theme.spacing.gap.m}px;
    flex-wrap: ${(props: any) => (props.$direction === 'row' ? 'wrap' : 'nowrap')};
`;

export const RadioGroup = ({
    options,
    value: controlledValue,
    defaultValue,
    onChange,
    direction = 'column',
    disabled = false,
}: RadioGroupProps) => {
    const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);

    const activeValue = controlledValue !== undefined ? controlledValue : internalValue;

    const handleSelect = (selectedValue: string) => {
        if (controlledValue === undefined) {
            setInternalValue(selectedValue);
        }
        onChange?.(selectedValue);
    };

    return (
        <GroupContainer $direction={direction} accessibilityRole="radiogroup">
            {options.map((option) => (
                <RadioButton
                    key={option.value}
                    value={option.value}
                    label={option.label}
                    checked={activeValue === option.value}
                    disabled={disabled || option.disabled}
                    onPress={handleSelect}
                />
            ))}
        </GroupContainer>
    );
};
