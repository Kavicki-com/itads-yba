import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Rating } from './Rating';

const meta = {
    title: 'Components/Rating',
    component: Rating,
    argTypes: {
        rate: {
            control: 'select',
            options: ['00', '01', '02', '03', '04', '05'],
        },
        size: {
            control: 'radio',
            options: ['Default', 'small'],
        },
    },
    parameters: {
        docs: {
            description: {
                component: 'Rating component used for rendering review/rating scores as a 5-star composition. Extracted from Figma.',
            },
        },
    },
} satisfies Meta<typeof Rating>;

export default meta;

type Story = StoryObj<typeof meta>;

const RatingWithState = (args: React.ComponentProps<typeof Rating>) => {
    const [rate, setRate] = React.useState(args.rate || '00');
    
    // Sync with controls
    React.useEffect(() => {
        if (args.rate) setRate(args.rate);
    }, [args.rate]);

    return <Rating {...args} rate={rate} onRateChange={setRate} />;
};

export const Default: Story = {
    args: {
        rate: '01',
        size: 'Default',
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <View style={{ flexDirection: 'row', backgroundColor: '#fafafa', padding: 16, borderRadius: 8 }}>
                    <RatingWithState {...args} />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Static States Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Rating Showcase</Title>
                <View style={{ gap: 16 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s" style={{ width: 150 }}>5 Stars (Default)</Title>
                        <Rating rate="05" />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s" style={{ width: 150 }}>4 Stars (Default)</Title>
                        <Rating rate="04" />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s" style={{ width: 150 }}>3 Stars (Default)</Title>
                        <Rating rate="03" />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s" style={{ width: 150 }}>0 Stars (Default)</Title>
                        <Rating rate="00" />
                    </View>
                    
                    <View style={{ height: 1, backgroundColor: '#dadada', marginVertical: 8 }} />
                    
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s" style={{ width: 150 }}>5 Stars (Small)</Title>
                        <Rating rate="05" size="small" />
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                        <Title variant="title/s" style={{ width: 150 }}>2 Stars (Small)</Title>
                        <Rating rate="02" size="small" />
                    </View>
                </View>
            </View>

        </View>
    ),
};
