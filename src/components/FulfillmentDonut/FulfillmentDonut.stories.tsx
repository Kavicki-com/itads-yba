import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { FulfillmentDonut } from './FulfillmentDonut';

const meta = {
    title: 'Charts/FulfillmentDonut',
    component: FulfillmentDonut,
    parameters: {
        docs: {
            description: {
                component:
                    'Donut chart for two-segment fulfillment breakdown (pickups vs deliveries). Wraps react-native-gifted-charts PieChart in donut mode with center label and bottom legend. Used in MarketerDashboard "Retiradas/Entregas" section. Figma node 308:28710.',
            },
        },
    },
} satisfies Meta<typeof FulfillmentDonut>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        deliveries: 85,
        pickups: 49.24,
        centerLabel: '134.24',
    },
    render: (args) => (
        <View style={{ padding: 24, gap: 24 }}>
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <FulfillmentDonut {...args} />
            </View>
        </View>
    ),
};

export const HalfHalf: Story = {
    args: {
        deliveries: 50,
        pickups: 50,
        centerLabel: '100',
    },
};

export const PickupHeavy: Story = {
    args: {
        deliveries: 10,
        pickups: 90,
        centerLabel: '100',
    },
};
