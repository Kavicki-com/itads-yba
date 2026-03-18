import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from './Title';

const meta = {
    title: 'Components/Title',
    component: Title,
    argTypes: {
        variant: {
            control: 'select',
            options: ['display/l', 'display/m', 'display/s', 'title/l', 'title/m', 'title/s', 'title/xs'],
        },
        color: { control: 'color' },
        children: { control: 'text' },
    },
} satisfies Meta<typeof Title>;

export default meta;
type Story = StoryObj<typeof meta>;

// Single unified story containing both the controls playground and visual showcase
export const Default: Story = {
    args: {
        children: 'Playground Title',
        variant: 'title/m',
    },
    render: (args) => (
        <View style={{ gap: 40 }}>
            {/* Interactive Area */}
            <View style={{ padding: 24, gap: 16, backgroundColor: '#f0f0f0', borderRadius: 16 }}>
                <Title variant="title/s">Playground (Use os Controls abaixo)</Title>
                <Title {...args} />
            </View>

            {/* Showcase Area */}
            <View style={{ padding: 24, gap: 16 }}>
                <Title variant="title/s">Display (Montserrat Bold)</Title>
                <View style={{ gap: 8 }}>
                    <Title variant="display/l">Display L (32px)</Title>
                    <Title variant="display/m">Display M (28px)</Title>
                    <Title variant="display/s">Display S (24px)</Title>
                </View>

                <Title variant="title/s" style={{ marginTop: 16 }}>Titles (Montserrat Bold)</Title>
                <View style={{ gap: 8 }}>
                    <Title variant="title/l">Title L (24px)</Title>
                    <Title variant="title/m">Title M (20px)</Title>
                    <Title variant="title/s">Title S (16px)</Title>
                    <Title variant="title/xs">Title XS (14px)</Title>
                </View>
            </View>
        </View>
    )
};
