import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { DeliveryConfirmationCard } from './DeliveryConfirmationCard';

const meta = {
    title: 'Components/DeliveryConfirmationCard',
    component: DeliveryConfirmationCard,
    argTypes: {
        userType: {
            options: ['customer', 'marketer'],
            control: { type: 'radio' },
        },
        status: {
            options: ['idle', 'success', 'error'],
            control: { type: 'select' },
        },
        code: { control: 'text' },
    },
} satisfies Meta<typeof DeliveryConfirmationCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CustomerIdle: Story = {
    args: {
        userType: 'customer',
        status: 'idle',
        code: '4821',
    },
};

export const CustomerSuccess: Story = {
    args: {
        userType: 'customer',
        status: 'success',
        code: '4821',
    },
};

export const CustomerError: Story = {
    args: {
        userType: 'customer',
        status: 'error',
        code: '4821',
    },
};

export const MarketerIdle: Story = {
    args: {
        userType: 'marketer',
        status: 'idle',
        code: '4821',
    },
};

export const MarketerSuccess: Story = {
    args: {
        userType: 'marketer',
        status: 'success',
        code: '4821',
    },
};

export const MarketerError: Story = {
    args: {
        userType: 'marketer',
        status: 'error',
        code: '4821',
    },
};

export const OnScreen: Story = {
    render: (args) => (
        <View style={{ padding: 20, backgroundColor: '#f0f0f0', flex: 1, alignItems: 'center' }}>
            <DeliveryConfirmationCard {...args} />
        </View>
    ),
    args: {
        userType: 'customer',
        code: '1234',
    },
};
