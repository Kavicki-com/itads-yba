import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Select } from './Select';

const meta = {
    title: 'Components/Select',
    component: Select,
    argTypes: {
        label: { control: 'text' },
        placeholder: { control: 'text' },
        description: { control: 'text' },
        disabled: { control: 'boolean' },
        error: { control: 'boolean' },
        value: { control: 'text' },
        options: { control: false },
    },
    parameters: {
        docs: {
            description: {
                component: 'Select/Combobox component allowing users to choose an option from a dropdown list.',
            },
        },
    },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

const MOCK_OPTIONS = [
    { label: 'Opção 1', value: 'op1' },
    { label: 'Opção 2', value: 'op2' },
    { label: 'Opção 3', value: 'op3' },
];

const SelectWithState = (args: React.ComponentProps<typeof Select>) => {
    const [val, setVal] = useState(args.value);

    React.useEffect(() => {
        if (args.value !== undefined) setVal(args.value);
    }, [args.value]);

    return (
        <Select
            {...args}
            value={val}
            onSelect={(newVal) => {
                setVal(newVal);
                args.onSelect?.(newVal);
            }}
        />
    );
};

export const Default: Story = {
    args: {
        label: 'Categoria',
        placeholder: 'Selecione uma opção',
        description: 'Escolha pelo menos uma categoria',
        options: MOCK_OPTIONS,
        disabled: false,
        error: false,
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View style={{ zIndex: 100 }}>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <SelectWithState {...args} />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada', zIndex: 1 }} />

            {/* Showcase */}
            <View style={{ zIndex: 1 }}>
                <Title variant="title/m" style={{ marginBottom: 16 }}>States Showcase</Title>
                {/* Note: Interacting with absolute positioned elements in a column requires zIndex management. */}
                <View style={{ gap: 24 }}>
                    <View style={{ zIndex: 4 }}>
                        <Select label="Default" placeholder="Selecione..." options={MOCK_OPTIONS} description="Clique para abrir" />
                    </View>
                    
                    <View style={{ zIndex: 3 }}>
                        <Select label="Selected" placeholder="Selecione..." value="op1" options={MOCK_OPTIONS} />
                    </View>
                    
                    <View style={{ zIndex: 2 }}>
                        <Select label="Error" placeholder="Selecione..." error options={MOCK_OPTIONS} description="Campo obrigatório" />
                    </View>
                    
                    <View style={{ zIndex: 1 }}>
                        <Select label="Disabled" placeholder="Selecione..." disabled options={MOCK_OPTIONS} />
                    </View>
                </View>
            </View>
        </View>
    ),
};
