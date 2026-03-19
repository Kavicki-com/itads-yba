import React, { useState } from 'react';
import { Platform } from 'react-native';
import styled from 'styled-components/native';
import { Checkbox } from './Checkbox';

export interface CheckboxGroupOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export interface CheckboxGroupProps {
    options: CheckboxGroupOption[];
    values?: string[];
    defaultValues?: string[];
    onChange?: (values: string[]) => void;
    direction?: 'row' | 'column';
    disabled?: boolean;
}

const GroupContainer = styled.View<{ $direction: 'row' | 'column' }>`
    flex-direction: ${(props: any) => props.$direction};
    gap: ${(props: any) => props.theme.spacing.gap.m}px;
    flex-wrap: ${(props: any) => (props.$direction === 'row' ? 'wrap' : 'nowrap')};
`;

export const CheckboxGroup = ({
    options,
    values: controlledValues,
    defaultValues = [],
    onChange,
    direction = 'column',
    disabled = false,
}: CheckboxGroupProps) => {
    const [internalValues, setInternalValues] = useState<string[]>(defaultValues);

    const activeValues = controlledValues !== undefined ? controlledValues : internalValues;

    const handleToggle = (optionValue: string, checked: boolean) => {
        let newValues = [...activeValues];

        if (checked && !newValues.includes(optionValue)) {
            newValues.push(optionValue);
        } else if (!checked) {
            newValues = newValues.filter((v) => v !== optionValue);
        }

        if (controlledValues === undefined) {
            setInternalValues(newValues);
        }

        onChange?.(newValues);
    };

    return (
        <GroupContainer $direction={direction} accessibilityRole={Platform.OS === 'web' ? 'group' as any : undefined}>
            {options.map((option) => (
                <Checkbox
                    key={option.value}
                    label={option.label}
                    checked={activeValues.includes(option.value)}
                    disabled={disabled || option.disabled}
                    onChange={(checked) => handleToggle(option.value, checked)}
                />
            ))}
        </GroupContainer>
    );
};
