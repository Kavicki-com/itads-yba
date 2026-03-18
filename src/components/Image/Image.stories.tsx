import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Image } from './Image';

const meta = {
    title: 'Components/Image',
    component: Image,
    argTypes: {
        width: { control: 'text', description: 'Width in pixels or percentage (e.g. "100%", 200)' },
        height: { control: 'text', description: 'Height in pixels or percentage' },
        resizeMode: {
            control: 'select',
            options: ['cover', 'contain', 'stretch', 'repeat', 'center'],
        },
        source: { control: 'text' },
        testID: { control: 'text' },
    },
    parameters: {
        docs: {
            description: {
                component: 'Simplified Image component with a restricted API exposing only essential props.',
            },
        },
    },
} satisfies Meta<typeof Image>;

export default meta;

type Story = StoryObj<typeof meta>;

const SAMPLE_IMAGE = 'https://picsum.photos/400/300';

export const Default: Story = {
    args: {
        width: 200,
        height: 200,
        resizeMode: 'cover',
        source: SAMPLE_IMAGE,
    },
};

export const Gallery: Story = {
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Resize Modes (150x150 Container vs 400x300 Image)</Title>
                <View style={{ flexDirection: 'row', gap: 16, flexWrap: 'wrap' }}>
                    <View style={{ alignItems: 'center', gap: 8 }}>
                        <Image source={SAMPLE_IMAGE} width={150} height={150} resizeMode="cover" />
                        <Title variant="title/xs">cover</Title>
                    </View>
                    <View style={{ alignItems: 'center', gap: 8 }}>
                        <Image source={SAMPLE_IMAGE} width={150} height={150} resizeMode="contain" />
                        <Title variant="title/xs">contain</Title>
                    </View>
                    <View style={{ alignItems: 'center', gap: 8 }}>
                        <Image source={SAMPLE_IMAGE} width={150} height={150} resizeMode="stretch" />
                        <Title variant="title/xs">stretch</Title>
                    </View>
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Percentage (100% width, 100px height)</Title>
                <View style={{ width: '100%', backgroundColor: '#eee', padding: 10 }}>
                    <Image source={SAMPLE_IMAGE} width="100%" height={100} resizeMode="cover" />
                </View>
            </View>
        </View>
    ),
};
