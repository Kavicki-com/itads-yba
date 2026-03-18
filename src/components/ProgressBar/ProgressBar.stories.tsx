import type { Meta, StoryObj } from '@storybook/react';
import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Text } from '../Text';
import { ProgressBar } from './ProgressBar';

const meta = {
    title: 'Components/ProgressBar',
    component: ProgressBar,
    argTypes: {
        progress: {
            control: { type: 'range', min: 0, max: 100, step: 1 },
        },
        width: {
            control: 'text'
        }
    },
    parameters: {
        docs: {
            description: {
                component: 'A progress bar component typically used for upload feedback. Extracted from Figma node 2054:2116.',
            },
        },
    },
} satisfies Meta<typeof ProgressBar>;

export default meta;

type Story = StoryObj<typeof meta>;

const AnimatedProgressBar = (args: any) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => (prev >= 100 ? 0 : prev + 10));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return <ProgressBar {...args} progress={progress} />;
};

export const Default: Story = {
    args: {
        progress: 50,
        width: 320,
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <ProgressBar {...args} />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Showcase</Title>
                <View style={{ gap: 24 }}>
                    <View>
                        <Text variant="body/s" style={{ marginBottom: 8 }}>Empty (0%)</Text>
                        <ProgressBar progress={0} width={220} />
                    </View>
                    <View>
                        <Text variant="body/s" style={{ marginBottom: 8 }}>Partial (35%)</Text>
                        <ProgressBar progress={35} width={220} />
                    </View>
                    <View>
                        <Text variant="body/s" style={{ marginBottom: 8 }}>Complete (100%)</Text>
                        <ProgressBar progress={100} width={220} />
                    </View>
                    <View>
                        <Title variant="title/xs" style={{ marginBottom: 8 }}>Dynamic Animation (Demo)</Title>
                        <AnimatedProgressBar width={320} />
                    </View>
                </View>
            </View>
        </View>
    ),
};
