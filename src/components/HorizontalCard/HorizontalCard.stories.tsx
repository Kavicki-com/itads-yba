import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { HorizontalCard } from './HorizontalCard';
import { View, Text } from 'react-native';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { contentColors } from '../../theme/colors';

const meta = {
    title: 'Components/HorizontalCard',
    component: HorizontalCard,
    decorators: [
        (Story) => (
            <ThemeProvider>
                <View style={{ padding: 20, backgroundColor: '#f5f5f5', alignItems: 'center' }}>
                    <Story />
                </View>
            </ThemeProvider>
        ),
    ],
    argTypes: {
        state: {
            control: 'select',
            options: ['default', 'active', 'disable'],
        },
        title: {
            control: 'text',
        },
        description: {
            control: 'text',
        },
        onPress: { action: 'pressed' }
    },
} satisfies Meta<typeof HorizontalCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// Placeholder para o ícone no Storybook
const PlaceholderIcon = ({ color }: { color: string }) => (
    <View style={{ width: 14, height: 14, borderWidth: 2, borderColor: color, transform: [{ rotate: '45deg' }] }} />
);

export const Default: Story = {
    args: {
        title: 'Card Title',
        description: 'Card label with short text explaining its content',
        state: 'default',
        leftIcon: <PlaceholderIcon color={contentColors.dark} />,
        rightIcon: <PlaceholderIcon color={contentColors.dark} />,
    },
};

export const Active: Story = {
    args: {
        title: 'Card Title',
        description: 'Card label with short text explaining its content',
        state: 'active',
        leftIcon: <PlaceholderIcon color={contentColors.primary} />,
        rightIcon: <PlaceholderIcon color={contentColors.primary} />,
    },
};

export const Disabled: Story = {
    args: {
        title: 'Card Title',
        description: 'Card label with short text explaining its content',
        state: 'disable',
        leftIcon: <PlaceholderIcon color={contentColors.disable} />,
        rightIcon: <PlaceholderIcon color={contentColors.disable} />,
    },
};

export const WithoutIcons: Story = {
    args: {
        title: 'Card Title',
        description: 'Card label with short text explaining its content',
        state: 'default',
    },
};

export const Minimal: Story = {
    args: {
        title: 'Card Title Only',
        state: 'default',
        rightIcon: <PlaceholderIcon color={contentColors.dark} />,
    },
};
