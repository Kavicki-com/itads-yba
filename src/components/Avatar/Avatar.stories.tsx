import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Avatar } from './Avatar';

const meta = {
    title: 'Components/Avatar',
    component: Avatar,
    argTypes: {
        orientation: {
            options: ['Horizontal', 'Vertical'],
            control: { type: 'select' },
        },
        size: {
            options: ['Default', 'Large'],
            control: { type: 'select' },
        },
    },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultProps = {
    label: 'Thiago Neves',
    source: 'https://i.pravatar.cc/150?u=thiago',
};

export const Horizontal: Story = {
    args: {
        ...defaultProps,
        orientation: 'Horizontal',
    },
};

export const Vertical: Story = {
    args: {
        ...defaultProps,
        orientation: 'Vertical',
    },
};

export const Large: Story = {
    args: {
        ...defaultProps,
        size: 'Large',
        orientation: 'Vertical',
    },
};

export const NoLabel: Story = {
    args: {
        ...defaultProps,
        showLabel: false,
    },
};

export const Placeholder: Story = {
    args: {
        ...defaultProps,
        source: undefined,
    },
};

export const AllVariants: Story = {
    render: () => (
        <View style={{ gap: 24, alignItems: 'flex-start' }}>
            <Avatar {...defaultProps} orientation="Horizontal" />
            <Avatar {...defaultProps} orientation="Vertical" />
            <Avatar {...defaultProps} size="Large" orientation="Horizontal" />
            <Avatar {...defaultProps} size="Large" orientation="Vertical" />
        </View>
    ),
};
