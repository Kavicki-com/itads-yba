import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Title } from '../Title';
import { TextInput } from './TextInput';

const meta = {
    title: 'Components/TextInput',
    component: TextInput,
    argTypes: {
        label: { control: 'text' },
        description: { control: 'text' },
        placeholder: { control: 'text' },
        disabled: { control: 'boolean' },
        error: { control: 'boolean' },
        value: { control: 'text' },
        icon: { control: false },
        onFocus: { control: false },
        onBlur: { control: false },
    },
    parameters: {
        docs: {
            description: {
                component: 'TextInput component used for gathering user text input. Based on Figma "Input".',
            },
        },
    },
} satisfies Meta<typeof TextInput>;

export default meta;

type Story = StoryObj<typeof meta>;

// Custom wrapper to hold state for the interactive Playground
const TextInputWithState = (args: React.ComponentProps<typeof TextInput>) => {
    const [val, setVal] = useState(args.value || '');

    React.useEffect(() => {
        if (args.value !== undefined) setVal(args.value);
    }, [args.value]);

    return (
        <TextInput
            {...args}
            value={val}
            onChangeText={(text) => {
                setVal(text);
                args.onChangeText?.(text);
            }}
        />
    );
};

export const Default: Story = {
    args: {
        label: 'Nome completo',
        placeholder: 'Digite seu nome',
        description: 'Descrição auxiliar',
        disabled: false,
        error: false,
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <TextInputWithState {...args} />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>States Showcase</Title>
                <View style={{ gap: 24 }}>
                    <TextInput label="Default" placeholder="Input-text" description="description" />
                    
                    <TextInput label="Default c/ Ícone" placeholder="Input-text" icon={<Feather name="search" size={16} color="#5f5f5f" />} />
                    
                    <TextInput label="Filled" value="Valor preenchido" description="description" />
                    
                    <TextInput label="Error" placeholder="Input-text" error description="Something went wrong" />
                    
                    <TextInput label="Disabled" placeholder="Input-text" disabled description="description" />
                </View>
            </View>
        </View>
    ),
};
