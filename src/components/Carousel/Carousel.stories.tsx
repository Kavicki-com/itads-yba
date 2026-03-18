import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Carousel } from './Carousel';
import { HorizontalCard } from '../HorizontalCard';
import { OrderSummaryCard } from '../OrderSummaryCard';
import { OrderCard } from '../OrderCard';

const meta = {
    title: 'Components/Carousel',
    component: Carousel,
} satisfies Meta<typeof Carousel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithOrderSummaries: Story = {
    args: {} as any,
    render: () => (
        <Carousel>
            <OrderSummaryCard
                totalValue="R$ 45,90"
                items="Batata 1kg, Cenoura 0.5kg, Abobrinha 1kg, Tomate 1.5kg"
                paymentName="PIX"
                paymentDescription="Confirmado em 20 min"
                deliveryName="Entrega Expressa"
                deliveryDescription="Hoje, até as 18h"
            />
            <OrderSummaryCard
                totalValue="R$ 120,00"
                items="Abacaxi, Manga, Morango, Uva, Pêra, Maçã"
                paymentName="Cartão de Crédito"
                paymentDescription="Final **** 4321"
                deliveryName="Retirada"
                deliveryDescription="Rua das Frutas, 123"
            />
        </Carousel>
    ),
};

export const WithOrderCards: Story = {
    args: {} as any,
    render: () => (
        <Carousel>
            <OrderCard
                orderId="#0000001"
                customerName="Antônio Carlos Viera Silva"
                customerAddress="Avenida 123 de Oliveira 4 - São Paulo, SP"
                orderDetails="Batata 1kg, Cenoura 0.5kg, Abobrinha 1kg, Mandioca 2kg, Tomate 0.8kg..."
                orderPrice="R$ 165,35"
                status="pending"
            />
            <OrderCard
                orderId="#0000002"
                customerName="Maria Eduarda Santos"
                customerAddress="Rua Fictícia, 456 - São Paulo, SP"
                orderDetails="Ovos caipira, Leite fresco, Queijo Minas"
                orderPrice="R$ 82,90"
                status="accepted"
            />
        </Carousel>
    ),
};

export const MixedFullContent: Story = {
    args: {} as any,
    render: () => (
        <Carousel>
            <OrderCard
                orderId="#0000001"
                customerName="Antônio Carlos Viera Silva"
                customerAddress="Avenida 123 de Oliveira 4 - São Paulo, SP"
                orderDetails="Batata 1kg, Cenoura 0.5kg, Abobrinha 1kg, Mandioca 2kg, Tomate 0.8kg..."
                orderPrice="R$ 165,35"
                status="pending"
            />
            <OrderSummaryCard
                totalValue="R$ 45,90"
                items="Batata 1kg, Cenoura 0.5kg, Abobrinha 1kg, Tomate 1.5kg"
                paymentName="PIX"
                paymentDescription="Confirmado em 20 min"
                deliveryName="Entrega Expressa"
                deliveryDescription="Hoje, até as 18h"
            />
            <HorizontalCard
                title="Explorar Promoções"
                description="Confira as melhores ofertas"
                state="active"
            />
        </Carousel>
    ),
};
