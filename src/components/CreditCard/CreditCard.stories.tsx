import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { CreditCard } from './CreditCard';
import { Title } from '../Title';

const meta = {
    title: 'Components/CreditCard',
    component: CreditCard,
    argTypes: {
        isFlipped: { control: 'boolean' },
    },
    parameters: {
        docs: {
            description: {
                component: 'Credit card component with a interactive 3D flip animation.',
            },
        },
    },
} satisfies Meta<typeof CreditCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        cardNumber: '1234 5678 9012 3456',
        cvv: '123',
        expiry: '12/28',
        isFlipped: false,
    },
    render: function CreditCardStory(args) {
        const [flipped, setFlipped] = useState(false);

        return (
            <View style={{ gap: 20, padding: 20, alignItems: 'center' }}>
                <Title variant="title/m">Click the card to flip</Title>
                <Pressable onPress={() => setFlipped(!flipped)}>
                    <CreditCard {...args} isFlipped={flipped} />
                </Pressable>
            </View>
        );
    },
};
