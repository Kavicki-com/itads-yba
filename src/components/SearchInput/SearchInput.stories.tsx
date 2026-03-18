import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { SearchInput } from './SearchInput';

const meta = {
    title: 'Components/SearchInput',
    component: SearchInput,
    argTypes: {
        placeholder: { control: 'text' },
        disabled: { control: 'boolean' },
        error: { control: 'boolean' },
        value: { control: 'text' },
        onFocus: { control: false },
        onBlur: { control: false },
        onClear: { control: false },
    },
    parameters: {
        docs: {
            description: {
                component: 'Input extension designed specifically for searching, includes interactive close button when populated.',
            },
        },
    },
} satisfies Meta<typeof SearchInput>;

export default meta;

type Story = StoryObj<typeof meta>;

// Custom wrapper to hold state for the interactive Playground
const SearchInputWithState = (args: React.ComponentProps<typeof SearchInput>) => {
    const [val, setVal] = useState(args.value || '');

    React.useEffect(() => {
        if (args.value !== undefined) setVal(args.value);
    }, [args.value]);

    return (
        <SearchInput
            {...args}
            value={val}
            onChangeText={(text) => {
                setVal(text);
                args.onChangeText?.(text);
            }}
            onClear={() => {
                setVal('');
                args.onClear?.();
            }}
        />
    );
};

export const Default: Story = {
    args: {
        placeholder: 'Pesquisar...',
        disabled: false,
        error: false,
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <SearchInputWithState {...args} />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>States Showcase</Title>
                <View style={{ gap: 24 }}>
                    <SearchInput placeholder="Default (Empty)" />
                    
                    <SearchInput placeholder="Filled / Active" value="Termo buscado" />
                    
                    <SearchInput placeholder="Default" error description="Erro na busca" />
                    
                    <SearchInput placeholder="Disabled" disabled />
                </View>
            </View>
        </View>
    ),
};
