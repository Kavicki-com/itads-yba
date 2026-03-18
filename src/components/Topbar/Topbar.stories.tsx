import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Topbar } from './Topbar';
import { View } from 'react-native';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { contentColors } from '../../theme/colors';

const meta = {
    title: 'Components/Topbar',
    component: Topbar,
    decorators: [
        (Story) => (
            <ThemeProvider>
                <View style={{ padding: 20, backgroundColor: '#e5e5e5', width: 370 }}>
                    <Story />
                </View>
            </ThemeProvider>
        ),
    ],
    argTypes: {
        variant: {
            control: { type: 'select' },
            options: ['transparent', 'surface'],
        },
        title: {
            control: { type: 'text' },
        },
    },
} satisfies Meta<typeof Topbar>;

export default meta;
type Story = StoryObj<typeof meta>;

// Placeholder icons to test alignment visually
const HamburgerIcon = ({ color }: { color: string }) => (
    <View style={{ width: 18, height: 14, justifyContent: 'space-between' }}>
        <View style={{ height: 2, backgroundColor: color, borderRadius: 1 }} />
        <View style={{ height: 2, backgroundColor: color, borderRadius: 1 }} />
        <View style={{ height: 2, backgroundColor: color, borderRadius: 1 }} />
    </View>
);

const BellIcon = ({ color }: { color: string }) => (
    <View style={{ width: 16, height: 20, borderWidth: 2, borderColor: color, borderRadius: 8 }} />
);

export const Transparent: Story = {
    args: {
        variant: 'transparent',
        title: 'Label',
        leftIcon: <HamburgerIcon color={contentColors.dark} />,
        rightIcon: <BellIcon color={contentColors.dark} />,
    },
};

export const Surface: Story = {
    args: {
        variant: 'surface',
        title: 'Label',
        leftIcon: <HamburgerIcon color={contentColors.dark} />,
        rightIcon: <BellIcon color={contentColors.dark} />,
    },
};
