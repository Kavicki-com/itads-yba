import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { BottomNavbar, BottomTabType } from './BottomNavbar';

const meta = {
    title: 'Components/BottomNavbar',
    component: BottomNavbar,
    argTypes: {
        activeTab: {
            options: ['home', 'nutrition', 'receipt', 'business', 'settings'],
            control: { type: 'select' },
        },
    },
    parameters: {
        layout: 'fullscreen',
    },
    decorators: [
        (Story) => (
            <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: '#eaeaea' }}>
                <Story />
            </View>
        ),
    ],
} satisfies Meta<typeof BottomNavbar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const HomeSelected: Story = {
    args: {
        activeTab: 'home',
    },
};

export const NutritionSelected: Story = {
    args: {
        activeTab: 'nutrition',
    },
};

export const ReceiptSelected: Story = {
    args: {
        activeTab: 'receipt',
    },
};

export const Interactive: Story = {
    render: function BottomNavbarStory() {
        const [active, setActive] = useState<BottomTabType>('home');
        return (
            <BottomNavbar 
                activeTab={active} 
                onTabPress={(tab) => setActive(tab)} 
            />
        );
    }
};
