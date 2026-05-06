import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { PaymentCard, PaymentStatus } from './PaymentCard';

const meta = {
    title: 'Components/PaymentCard',
    component: PaymentCard,
    argTypes: {
        payType: {
            options: ['pix', 'credit-card'],
            control: { type: 'select' },
        },
        status: {
            options: ['idle', 'processing', 'approved', 'error'],
            control: { type: 'select' },
        },
    },
} satisfies Meta<typeof PaymentCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const PIX_DATA = {
    code: '00020126580014br.com.bcb.pix0136123e4567-e12b-12d1- 123-123456789012520400005303986540510.005802BR5915NOME DO RECEBEDOR6009SAO PAULO62070503***6304ABCD',
};

const CARD_DATA = {
    cardNumber: '4532 1234 5678 9012',
    expiry: '12/26',
    cvv: '123',
};

export const PixIdle: Story = {
    args: {
        payType: 'pix',
        status: 'idle',
        pixData: PIX_DATA,
    },
};

export const CreditCardIdle: Story = {
    args: {
        payType: 'credit-card',
        status: 'idle',
        cardData: CARD_DATA,
    },
};

export const Processing: Story = {
    args: {
        payType: 'credit-card',
        status: 'processing',
    },
};

export const Approved: Story = {
    args: {
        payType: 'credit-card',
        status: 'approved',
    },
};

export const Error: Story = {
    args: {
        payType: 'credit-card',
        status: 'error',
    },
};

export const InteractiveFlow: Story = {
    args: {} as any,
    render: function PaymentCardStory() {
        const [status, setStatus] = useState<PaymentStatus>('idle');
        const [type, setType] = useState<'pix' | 'credit-card'>('credit-card');

        const handleAction = (actionType: string) => {
            if (actionType === 'submit' || actionType === 'copy') {
                setStatus('processing');
                setTimeout(() => {
                    setStatus(Math.random() > 0.3 ? 'approved' : 'error');
                }, 2000);
            } else if (actionType === 'retry') {
                setStatus('idle');
            }
        };

        return (
            <View style={{ padding: 20 }}>
                <PaymentCard
                    payType={type}
                    status={status}
                    pixData={PIX_DATA}
                    cardData={CARD_DATA}
                    onAction={handleAction}
                />
            </View>
        );
    },
};
