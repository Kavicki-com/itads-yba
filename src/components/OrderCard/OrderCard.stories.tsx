import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { OrderCard } from './OrderCard';

const meta = {
    title: 'Components/OrderCard',
    component: OrderCard,
    argTypes: {
        status: {
            options: ['pending', 'accepted', 'canceled'],
            control: { type: 'select' },
        },
    },
} satisfies Meta<typeof OrderCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultProps = {
    orderId: '#0000001',
    customerName: 'Antônio Carlos Viera Silva',
    customerAddress: 'Avenida 123 de Oliveira 4 - São Paulo, SP',
    orderDetails: 'Batata 1kg, Cenoura 0.5kg, Abobrinha 1kg, Mandioca 2kg, Tomate 0.8kg, Alface 0.2kg, Cebolinha 0.1kg, Alho Poró 0.3kg, Morango 0.4kg, Manga 0.6kg, Abacaxi 1.5kg',
    orderPrice: 'R$ 165,35',
};

export const Pending: Story = {
    args: {
        ...defaultProps,
        status: 'pending',
    },
};

export const Accepted: Story = {
    args: {
        ...defaultProps,
        status: 'accepted',
    },
};

export const Canceled: Story = {
    args: {
        ...defaultProps,
        status: 'canceled',
    },
};

export const MultipleOrders: Story = {
    args: {} as any,
    render: () => (
        <View style={{ gap: 16, padding: 16 }}>
            <OrderCard {...defaultProps} status="pending" orderId="#0000001" />
            <OrderCard {...defaultProps} status="accepted" orderId="#0000002" />
            <OrderCard {...defaultProps} status="canceled" orderId="#0000003" />
        </View>
    ),
};
