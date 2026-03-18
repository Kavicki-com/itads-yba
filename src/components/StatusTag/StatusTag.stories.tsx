import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { StatusTag } from './StatusTag';

const meta = {
    title: 'Components/StatusTag',
    component: StatusTag,
    argTypes: {
        status: {
            control: 'select',
            options: ['accept', 'pending', 'canceled'],
        },
        label: {
            control: 'text'
        }
    },
    parameters: {
        docs: {
            description: {
                component: "StatusTag component used to indicate the progress or state of an item (e.g., 'Aceito', 'Pendente', 'Cancelado'). Extracted from Figma node 124:1284.",
            },
        },
    },
} satisfies Meta<typeof StatusTag>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        status: 'accept',
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <StatusTag {...args} />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Status Variants Showcase</Title>
                <View style={{ gap: 16 }}>
                    <StatusTag status="accept" />
                    <StatusTag status="pending" />
                    <StatusTag status="canceled" />
                </View>
            </View>
        </View>
    ),
};
