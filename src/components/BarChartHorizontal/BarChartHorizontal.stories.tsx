import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { BarChartHorizontal } from './BarChartHorizontal';

const meta = {
    title: 'Charts/BarChartHorizontal',
    component: BarChartHorizontal,
    parameters: {
        docs: {
            description: {
                component:
                    'Horizontal bar chart used to show ranked categories with values 0-100. Wraps react-native-gifted-charts. Used in MarketerDashboard "Seus produtos mais vendidos" section. Figma node 308:20644.',
            },
        },
    },
} satisfies Meta<typeof BarChartHorizontal>;

export default meta;

type Story = StoryObj<typeof meta>;

const figmaItems = [
    { label: 'Maça', value: 73, color: '#2A613D' },
    { label: 'Banana', value: 56, color: '#FF9200' },
    { label: 'Cenoura', value: 85, color: '#65D040' },
    { label: 'Tomate', value: 11, color: '#3FA6CD' },
    { label: 'Abobrinha', value: 22, color: '#F2415A' },
    { label: 'Laranja', value: 30, color: '#8979FF' },
];

export const Default: Story = {
    args: {
        items: figmaItems,
        maxValue: 100,
        height: 200,
        showLegend: true,
    },
    render: (args) => (
        <View style={{ padding: 24, gap: 24 }}>
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <BarChartHorizontal {...args} />
            </View>
        </View>
    ),
};

export const NoLegend: Story = {
    args: {
        items: figmaItems,
        maxValue: 100,
        showLegend: false,
    },
};

export const FewItems: Story = {
    args: {
        items: figmaItems.slice(0, 3),
        maxValue: 100,
        showLegend: true,
    },
};
