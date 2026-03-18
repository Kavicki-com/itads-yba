import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View, Text } from 'react-native';
import { Title } from '../Title';
import { ChipGroup } from './ChipGroup';

const meta = {
    title: 'Components/ChipGroup',
    component: ChipGroup,
    argTypes: {
        mode: {
            control: 'radio',
            options: ['single', 'multiple'],
        },
        maxSelections: {
            control: 'number',
            description: 'Maximum number of selectable items (only valid in multiple mode)',
        },
        onChange: { action: 'onChange' },
    },
    parameters: {
        docs: {
            description: {
                component: 'ChipGroup is a layout and logic manager that supports single or multiple select behavior for groups of Chips.',
            },
        },
    },
} satisfies Meta<typeof ChipGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        options: ['Maçã', 'Banana', 'Laranja', 'Morango', 'Uva'],
        mode: 'single',
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <View style={{ width: 328 }}>
                    <ChipGroup {...args} />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Modes Showcase</Title>
                <View style={{ gap: 24, width: 328 }}>
                    <View>
                        <Text style={{ fontFamily: 'Inter_400Regular', color: '#666', fontSize: 12, marginBottom: 12 }}>Single Select (Radio behavior)</Text>
                        <ChipGroup options={['Opção 1', 'Opção 2', 'Opção 3', 'Opção 4']} mode="single" initialValue="Opção 1" />
                    </View>

                    <View>
                        <Text style={{ fontFamily: 'Inter_400Regular', color: '#666', fontSize: 12, marginBottom: 12 }}>Multiple Select (Checkbox behavior)</Text>
                        <ChipGroup options={['Ação 1', 'Ação 2', 'Ação 3', 'Ação 4']} mode="multiple" initialValue={['Ação 1', 'Ação 3']} />
                    </View>

                    <View>
                        <Text style={{ fontFamily: 'Inter_400Regular', color: '#666', fontSize: 12, marginBottom: 12 }}>Multiple Select (Max 2 Allowed)</Text>
                        <ChipGroup options={['Item A', 'Item B', 'Item C', 'Item D']} mode="multiple" maxSelections={2} />
                    </View>
                </View>
            </View>
        </View>
    ),
};
