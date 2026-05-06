import React, { useState, useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { CardSelector } from './CardSelector';
import { View, Text } from 'react-native';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { contentColors } from '../../theme/colors';

type CardSelectorStoryArgs = React.ComponentProps<typeof CardSelector> & {
    optionCount?: number;
};

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error: any}> {
    constructor(props: any) { super(props); this.state = { hasError: false, error: null }; }
    static getDerivedStateFromError(error: any) { return { hasError: true, error }; }
    render() {
        if (this.state.hasError) {
            return <div style={{padding: 20}}>ERROR: {this.state.error?.toString()}</div>;
        }
        return this.props.children;
    }
}

const meta = {
    title: 'Components/CardSelector',
    component: CardSelector,
    decorators: [
        (Story) => (
            <ThemeProvider>
                <ErrorBoundary>
                    <View style={{ padding: 20, backgroundColor: '#f5f5f5', alignItems: 'center' }}>
                        <Story />
                    </View>
                </ErrorBoundary>
            </ThemeProvider>
        ),
    ],
    argTypes: {
        optionCount: {
            control: { type: 'select' },
            options: [2, 3, 4, 5, 6],
            description: 'Quantidade de opções a serem exibidas (Apenas Playground)',
        },
        value: {
            control: { type: 'text' },
            description: 'ID da opção atualmente selecionada',
        },
        onChange: { action: 'changed' },
    },
} satisfies Meta<CardSelectorStoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

// Placeholder icon for stories
const PlaceholderIcon = ({ color }: { color: string }) => (
    <View style={{ width: 14, height: 14, borderWidth: 2, borderColor: color, transform: [{ rotate: '45deg' }] }} />
);

export const Default: Story = {
    args: {
        optionCount: 4,
        value: 'opt1',
        options: [], // required by TS
    },
    render: function CardSelectorStory({ optionCount = 4, value: initialValue }) {
        const [currentValue, setCurrentValue] = useState<string | undefined>(initialValue);

        // Omitimos o ReactNode (ícones) porque o gerador de código fonte do Storybook 
        // causa um 'Maximum call stack size exceeded' ao tentar serializar JSX 
        // complexo repetidas vezes num array a cada clique.
        const options = Array.from({ length: optionCount }).map((_, index) => {
            const id = `opt${index + 1}`;
            const disabled = index === 2;
            return {
                id,
                title: disabled ? `Card Title ${index + 1} (Disabled)` : `Card Title ${index + 1}`,
                description: 'Card label genérico (sem ícones para evitar crash no Storybook)',
                disabled,
            };
        });

        return (
            <CardSelector
                options={options}
                value={currentValue}
                onChange={(val) => {
                    setCurrentValue(val);
                }}
                style={{ width: 328, flexShrink: 0 }}
            />
        );
    },
};
