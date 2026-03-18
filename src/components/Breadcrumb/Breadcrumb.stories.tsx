import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { BreadcrumbItem } from './BreadcrumbItem';

const meta = {
    title: 'Components/Breadcrumb',
    component: BreadcrumbItem,
    argTypes: {
        label: { control: 'text' },
        state: {
            control: 'radio',
            options: ['default', 'disable'],
        },
        isLast: { control: 'boolean' },
        onPress: { action: 'pressed' },
    },
    parameters: {
        docs: {
            description: {
                component: 'BreadcrumbItem component used to build navigation trails.',
            },
        },
    },
} satisfies Meta<typeof BreadcrumbItem>;

export default meta;

type Story = StoryObj<typeof meta>;

// Custom wrapper to show how it looks composed
const BreadcrumbTrail = () => {
    return (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <BreadcrumbItem label="Home" state="default" onPress={() => console.log('Home')} />
            <BreadcrumbItem label="Produtos" state="default" onPress={() => console.log('Produtos')} />
            <BreadcrumbItem label="Detalhes do Item" state="disable" isLast />
        </View>
    );
};

export const Default: Story = {
    args: {
        label: 'Label',
        state: 'default',
        isLast: false,
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <View style={{ flexDirection: 'row' }}>
                    <BreadcrumbItem {...args} />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Real Case Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Trail Showcase</Title>
                <BreadcrumbTrail />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Static States Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>States Showcase</Title>
                <View style={{ gap: 16 }}>
                    <BreadcrumbItem label="Label (Default)" state="default" />
                    <BreadcrumbItem label="Label (Disabled/Current)" state="disable" />
                    <BreadcrumbItem label="Label (Last Item)" state="default" isLast />
                </View>
            </View>
        </View>
    ),
};
