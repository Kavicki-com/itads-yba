import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { OrderSummaryCard } from './OrderSummaryCard';

const meta = {
    title: 'Components/OrderSummaryCard',
    component: OrderSummaryCard,
    argTypes: {
        onEditPayment: { action: 'onEditPayment' },
        onEditDelivery: { action: 'onEditDelivery' },
    },
    parameters: {
        docs: {
            description: {
                component: 'Component used to display the summary of an order, with sections for items, total value, and payment/delivery details.',
            },
        },
    },
} satisfies Meta<typeof OrderSummaryCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const SAMPLE_ITEMS = 'Batata 1kg, Cenoura 0.5kg, Abobrinha 1kg, Mandioca 2kg, Tomate 0.8kg, Alface 0.2kg, Cebolinha 0.1kg, Alho Poró 0.3kg, Morango 0.4kg, Manga 0.6kg, Abacaxi 1.5kg';

export const Default: Story = {
    args: {
        items: SAMPLE_ITEMS,
        totalValue: 'R$ 189,75',
    },
};

export const WithPayment: Story = {
    args: {
        items: SAMPLE_ITEMS,
        totalValue: 'R$ 189,75',
        paymentName: 'PIX',
        paymentDescription: 'Chave: 123.456.789-00',
    },
};

export const Complete: Story = {
    args: {
        items: SAMPLE_ITEMS,
        totalValue: 'R$ 189,75',
        paymentName: 'PIX',
        paymentDescription: 'Pagamento instantâneo',
        deliveryName: 'Entrega',
        deliveryDescription: '45 a 60 minutos',
    },
};
