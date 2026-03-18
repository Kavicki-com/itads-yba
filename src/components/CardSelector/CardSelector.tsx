import React, { useMemo } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { HorizontalCard } from '../HorizontalCard';
import { gap } from '../../theme/spacing';

export interface CardSelectorOption {
    id: string;
    title?: string;
    description?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    disabled?: boolean;
}

export interface CardSelectorProps extends Omit<ViewProps, 'children'> {
    options: CardSelectorOption[];
    value?: string;
    onChange?: (value: string) => void;
}

export const CardSelector: React.FC<CardSelectorProps> = ({
    options,
    value,
    onChange,
    style,
    ...rest
}) => {
    const containerStyle = useMemo(() => {
        return StyleSheet.create({
            container: {
                flexDirection: 'column',
                gap: gap.sm, // Figma utiliza 12px de gap
                width: '100%',
            },
        });
    }, []);

    return (
        <View style={[containerStyle.container, style]} {...rest}>
            {options.map((option) => {
                const isSelected = value === option.id;
                const state = option.disabled ? 'disable' : isSelected ? 'active' : 'default';

                return (
                    <HorizontalCard
                        key={option.id}
                        title={option.title}
                        description={option.description}
                        leftIcon={option.leftIcon}
                        rightIcon={option.rightIcon}
                        state={state}
                        onPress={() => {
                            if (!option.disabled && onChange) {
                                onChange(option.id);
                            }
                        }}
                    />
                );
            })}
        </View>
    );
};
