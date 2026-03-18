import React, { useState, useEffect } from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { Chip } from '../Chip';

export interface ChipGroupProps {
    /** The list of string options to display as chips */
    options: string[];
    /** Allows selecting a single item or multiple items */
    mode?: 'single' | 'multiple';
    /** Styling variant for the chips */
    variant?: 'default' | 'filter';
    /** (Multiple Mode Only) The maximum number of allowed selected chips */
    maxSelections?: number;
    /** The initially selected option(s) */
    initialValue?: string | string[];
    /** The fully controlled value (optional) */
    value?: string | string[];
    /** Callback when the selection changes */
    onChange?: (value: string | string[]) => void;
    /** Custom style for the wrapper */
    style?: StyleProp<ViewStyle>;
}

export const ChipGroup = ({
    options,
    mode = 'single',
    variant = 'filter',
    maxSelections,
    initialValue,
    value,
    onChange,
    style,
}: ChipGroupProps) => {
    // ... (rest of the logic remains same)
    const getBaseInitialState = (): string[] => {
        const val = value !== undefined ? value : initialValue;
        if (val === undefined) return [];
        return Array.isArray(val) ? val : [val];
    };

    const [selected, setSelected] = useState<string[]>(getBaseInitialState());

    // Sync with controlled value
    useEffect(() => {
        if (value !== undefined) {
            setSelected(Array.isArray(value) ? value : [value]);
        }
    }, [value]);

    const handlePress = (option: string) => {
        let newSelected = [...selected];

        if (mode === 'single') {
            if (newSelected.includes(option)) {
                newSelected = []; 
            } else {
                newSelected = [option];
            }
        } else {
            if (newSelected.includes(option)) {
                newSelected = newSelected.filter((item) => item !== option);
            } else {
                if (!maxSelections || newSelected.length < maxSelections) {
                    newSelected.push(option);
                }
            }
        }

        if (value === undefined) {
            setSelected(newSelected);
        }

        if (onChange) {
            if (mode === 'single') {
                onChange(newSelected[0] || '');
            } else {
                onChange(newSelected);
            }
        }
    };

    return (
        <View style={[{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, style]}>
            {options.map((option) => (
                <Chip
                    key={option}
                    label={option}
                    variant={variant}
                    state={selected.includes(option) ? 'active' : 'default'}
                    onPress={() => handlePress(option)}
                />
            ))}
        </View>
    );
};
