import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { QRCode } from './QRCode';

const meta = {
    title: 'Components/QRCode',
    component: QRCode,
    argTypes: {
        value: { control: 'text' },
        size: { control: 'number' },
    },
    parameters: {
        docs: {
            description: {
                component: 'Component for generating and displaying dynamic QR codes based on a string value.',
            },
        },
    },
} satisfies Meta<typeof QRCode>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: 'https://itads.com.br',
        size: 157.5,
    },
};

export const Large: Story = {
    args: {
        value: 'Custom size QR Code',
        size: 170,
    },
};
