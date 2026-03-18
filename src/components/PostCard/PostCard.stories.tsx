import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { PostCard } from './PostCard';

const meta = {
    title: 'Components/PostCard',
    component: PostCard,
    argTypes: {
        variant: {
            options: ['default', 'surface'],
            control: { type: 'select' },
        },
    },
} satisfies Meta<typeof PostCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultProps = {
    title: 'Alface Americana Un/Kg',
    description: 'Fresca e crocante, direto do produtor! Perfeita para suas saladas do dia a dia.',
    price: 'R$ 4,59',
    unit: 'Un',
    sellerName: 'Barraca do Zé da Couve',
    sellerAvatar: 'https://i.pravatar.cc/150?u=ze',
    productImage: 'https://images.unsplash.com/photo-1622206187746-539797614fc3?auto=format&fit=crop&q=80&w=400',
};

export const Default: Story = {
    args: {
        ...defaultProps,
        variant: 'default',
    },
};

export const Surface: Story = {
    args: {
        ...defaultProps,
        variant: 'surface',
    },
};

export const WithoutImage: Story = {
    args: {
        ...defaultProps,
        productImage: undefined,
        variant: 'surface',
    },
};

export const ListInCarousel: Story = {
    args: {} as any,
    render: (args) => (
        <View style={{ gap: 16 }}>
            <PostCard {...defaultProps} variant="surface" title="Alface Americana" />
            <PostCard {...defaultProps} variant="surface" title="Tomate Cereja" price="R$ 8,90" />
            <PostCard {...defaultProps} variant="surface" title="Cenoura Orgânica" price="R$ 3,20" unit="Kg" />
        </View>
    ),
};
