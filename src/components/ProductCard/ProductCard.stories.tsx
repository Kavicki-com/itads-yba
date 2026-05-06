import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { ProductCard } from './ProductCard';

const meta = {
    title: 'Components/ProductCard',
    component: ProductCard,
    argTypes: {
        state: {
            options: ['default', 'edit', 'Add', 'Added'],
            control: { type: 'select' },
        },
    },
} satisfies Meta<typeof ProductCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultProps = {
    name: 'Cenoura Orgânica',
    value: '0.5KG',
    price: 'R$ 4,50',
};

export const Default: Story = {
    args: {
        ...defaultProps,
        state: 'default',
    },
};

export const EditMode: Story = {
    args: {
        ...defaultProps,
        state: 'edit',
        isSelected: true,
    },
};

export const AddMode: Story = {
    args: {
        ...defaultProps,
        state: 'Add',
    },
};

export const AddedMode: Story = {
    args: {
        ...defaultProps,
        state: 'Added',
    },
};

export const ProductList: Story = {
    args: {} as any,
    render: function ProductCardStory() {
        const [selected, setSelected] = useState<Record<string, boolean>>({ 'Cebola Roxa': true });

        const toggle = (name: string) => {
            setSelected(prev => ({ ...prev, [name]: !prev[name] }));
        };

        return (
            <View style={{ gap: 12 }}>
                <ProductCard {...defaultProps} name="Alface Americana" value="1 Un" price="R$ 3,20" />
                <ProductCard {...defaultProps} name="Tomate Cereja" value="0.3KG" price="R$ 8,90" state="Add" />
                <ProductCard {...defaultProps} name="Batata Doce" value="1KG" price="R$ 6,50" state="Added" />
                <ProductCard 
                    {...defaultProps} 
                    name="Cebola Roxa" 
                    value="0.5KG" 
                    price="R$ 4,50" 
                    state="edit" 
                    isSelected={!!selected['Cebola Roxa']} 
                    onSelect={() => toggle('Cebola Roxa')}
                />
            </View>
        );
    }
};
