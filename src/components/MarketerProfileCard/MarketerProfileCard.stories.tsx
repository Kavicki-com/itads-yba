import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { MarketerProfileCard } from './MarketerProfileCard';

const meta = {
    title: 'Components/MarketerProfileCard',
    component: MarketerProfileCard,
} satisfies Meta<typeof MarketerProfileCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        name: 'Barraca do Zé da Couve',
        sinceLabel: 'Desde 2024',
        rate: '04',
        avatarSource: 'https://i.pravatar.cc/150?u=ze',
    },
};

export const HighRating: Story = {
    args: {
        name: 'Horta da Maria',
        sinceLabel: 'Desde 2021',
        rate: '05',
        avatarSource: 'https://i.pravatar.cc/150?u=maria',
    },
};

export const NoAvatar: Story = {
    args: {
        name: 'Feira Orgânica',
        sinceLabel: 'Desde 2025',
        rate: '03',
    },
};
