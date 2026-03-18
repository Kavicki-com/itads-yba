import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { RatingStar } from './RatingStar';

const meta = {
    title: 'Components/RatingStar',
    component: RatingStar,
    argTypes: {
        state: {
            control: 'radio',
            options: ['empty', 'full'],
        },
        size: {
            control: 'radio',
            options: ['Default', 'small'],
        },
    },
    parameters: {
        docs: {
            description: {
                component: 'RatingStar component used for rendering review/rating scores. Extracted from Figma "RatingStar".',
            },
        },
    },
} satisfies Meta<typeof RatingStar>;

export default meta;

type Story = StoryObj<typeof meta>;

// Custom wrapper to show a 5-star rating composition
const FiveStarRating = ({ score, size = 'Default' }: { score: number, size?: 'Default' | 'small' }) => {
    return (
        <View style={{ flexDirection: 'row', gap: size === 'small' ? 2 : 4 }}>
            {[1, 2, 3, 4, 5].map((item) => (
                <RatingStar 
                    key={item} 
                    state={item <= score ? 'full' : 'empty'} 
                    size={size} 
                />
            ))}
        </View>
    );
};

export const Default: Story = {
    args: {
        state: 'full',
        size: 'Default',
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <View style={{ flexDirection: 'row', backgroundColor: '#fafafa', padding: 16, borderRadius: 8 }}>
                    <RatingStar {...args} />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Real Case Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Rating Showcase</Title>
                <View style={{ gap: 16 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s">5 Stars (Default)</Title>
                        <FiveStarRating score={5} />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s">3 Stars (Default)</Title>
                        <FiveStarRating score={3} />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s">4 Stars (Small)</Title>
                        <FiveStarRating score={4} size="small" />
                    </View>
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Static States Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Atomic States Showcase</Title>
                <View style={{ gap: 24, flexDirection: 'row', flexWrap: 'wrap' }}>
                    <View style={{ alignItems: 'center', gap: 8 }}>
                        <RatingStar state="full" size="Default" />
                        <Title variant="title/xs">Full Default</Title>
                    </View>
                    <View style={{ alignItems: 'center', gap: 8 }}>
                        <RatingStar state="empty" size="Default" />
                        <Title variant="title/xs">Empty Default</Title>
                    </View>
                    <View style={{ alignItems: 'center', gap: 8 }}>
                        <RatingStar state="full" size="small" />
                        <Title variant="title/xs">Full Small</Title>
                    </View>
                    <View style={{ alignItems: 'center', gap: 8 }}>
                        <RatingStar state="empty" size="small" />
                        <Title variant="title/xs">Empty Small</Title>
                    </View>
                </View>
            </View>
        </View>
    ),
};
