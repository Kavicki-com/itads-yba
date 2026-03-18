import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Text } from './Text';

const meta = {
    title: 'Components/Text',
    component: Text,
    argTypes: {
        variant: {
            control: 'select',
            options: [
                'subtitle/l', 'subtitle/m', 'subtitle/s',
                'body/l', 'body/l-bold', 'body/m', 'body/m-bold', 'body/s', 'body/s-bold',
                'label/l', 'label/m', 'label/s',
                'caption/m', 'caption/s', 'caption/s-bold'
            ],
        },
        color: { control: 'color' },
        children: { control: 'text' },
    },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

// Single unified story containing both the controls playground and visual showcase
export const Default: Story = {
    args: {
        children: 'Playground Text',
        variant: 'body/m',
    },
    render: (args) => (
        <View style={{ gap: 40 }}>
            {/* Interactive Area */}
            <View style={{ padding: 24, gap: 16, backgroundColor: '#f0f0f0', borderRadius: 16 }}>
                <Title variant="title/s">Playground (Use os Controls abaixo)</Title>
                <Text {...args} />
            </View>

            {/* Showcase Area */}
            <View style={{ padding: 24, gap: 16 }}>
                <Title variant="title/s">Subtitles (Inter Medium)</Title>
                <View style={{ gap: 8 }}>
                    <Text variant="subtitle/l">Subtitle L (24px)</Text>
                    <Text variant="subtitle/m">Subtitle M (20px)</Text>
                    <Text variant="subtitle/s">Subtitle S (16px)</Text>
                </View>

                <Title variant="title/s" style={{ marginTop: 16 }}>Body (Inter)</Title>
                <View style={{ gap: 8 }}>
                    <Text variant="body/l">Body L (16px Reg)</Text>
                    <Text variant="body/l-bold">Body L Bold (16px Bold)</Text>
                    <Text variant="body/m">Body M (14px Reg)</Text>
                    <Text variant="body/m-bold">Body M Bold (14px Bold)</Text>
                    <Text variant="body/s">Body S (12px Reg)</Text>
                    <Text variant="body/s-bold">Body S Bold (12px Bold)</Text>
                </View>

                <Title variant="title/s" style={{ marginTop: 16 }}>Labels (Inter Medium)</Title>
                <View style={{ gap: 8 }}>
                    <Text variant="label/l">Label L (16px)</Text>
                    <Text variant="label/m">Label M (14px)</Text>
                    <Text variant="label/s">Label S (12px)</Text>
                </View>

                <Title variant="title/s" style={{ marginTop: 16 }}>Captions (Inter)</Title>
                <View style={{ gap: 8 }}>
                    <Text variant="caption/m">Caption M (12px Reg)</Text>
                    <Text variant="caption/s">Caption S (8px Med)</Text>
                    <Text variant="caption/s-bold">Caption S Bold (8px Bold)</Text>
                </View>
            </View>
        </View>
    )
};
