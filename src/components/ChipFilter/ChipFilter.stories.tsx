import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { Title } from '../Title';
import { ChipFilter } from './ChipFilter';

const meta = {
    title: 'Components/ChipFilter',
    component: ChipFilter,
    argTypes: {
        label: { control: 'text' },
        state: {
            control: 'radio',
            options: ['default', 'active', 'disable'],
        },
    },
    parameters: {
        docs: {
            description: {
                component: 'ChipFilter standalone component extracted from Figma "ChipFilter" (node 426:1550).',
            },
        },
    },
} satisfies Meta<typeof ChipFilter>;

export default meta;

type Story = StoryObj<typeof meta>;

const ChipFilterWithState = (args: React.ComponentProps<typeof ChipFilter>) => {
    const [state, setState] = useState(args.state || 'default');
    React.useEffect(() => {
        if (args.state) setState(args.state);
    }, [args.state]);

    const handlePress = () => {
        if (state !== 'disable') {
            setState(state === 'active' ? 'default' : 'active');
        }
        args.onPress?.();
    };

    return <ChipFilter {...args} state={state} onPress={handlePress} />;
};

export const Default: Story = {
    args: { label: 'Label', state: 'default' },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                    <ChipFilterWithState {...args} />
                </View>
            </View>
            <View style={{ height: 1, backgroundColor: '#dadada' }} />
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Showcase</Title>
                <View style={{ gap: 24, flexDirection: 'row', flexWrap: 'wrap' }}>
                    <ChipFilter label="Label (Default)" state="default" />
                    <ChipFilter label="Label (Active)" state="active" />
                    <ChipFilter label="Label (Disable)" state="disable" />
                </View>
            </View>
        </View>
    ),
};
