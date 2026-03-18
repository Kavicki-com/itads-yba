import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View, Text as RNText } from 'react-native';
import { Title } from '../Title';
import { Text } from '../Text';
import { Chip } from './Chip';

const meta = {
    title: 'Components/Chip',
    component: Chip,
    argTypes: {
        label: { control: 'text' },
        state: {
            control: 'radio',
            options: ['default', 'active', 'disable'],
        },
        variant: {
            control: 'radio',
            options: ['default', 'filter'],
        },
    },
    parameters: {
        docs: {
            description: {
                component: 'Chip component used for toggles and filters. Supports a standard "default" variant and a specific "filter" (green) variant.',
            },
        },
    },
} satisfies Meta<typeof Chip>;

export default meta;

type Story = StoryObj<typeof meta>;

// Custom wrapper to hold interactive state for Playground
const ChipWithState = (args: React.ComponentProps<typeof Chip>) => {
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

    return <Chip {...args} state={state} onPress={handlePress} />;
};

export const Default: Story = {
    args: {
        label: 'Filtro',
        state: 'default',
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                    <ChipWithState {...args} />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Atomic States Showcase</Title>
                
                <Text variant="body/s" style={{ marginBottom: 8 }}>Default Variant</Text>
                <View style={{ gap: 24, flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 }}>
                    <Chip label="Default" variant="default" state="default" />
                    <Chip label="Active" variant="default" state="active" />
                    <Chip label="Disable" variant="default" state="disable" />
                </View>

                <Text variant="body/s" style={{ marginBottom: 8 }}>Filter Variant (Green)</Text>
                <View style={{ gap: 24, flexDirection: 'row', flexWrap: 'wrap' }}>
                    <Chip label="Default" variant="filter" state="default" />
                    <Chip label="Active" variant="filter" state="active" />
                    <Chip label="Disable" variant="filter" state="disable" />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada', marginTop: 24, marginBottom: 24 }} />

            {/* Layout Variations Showcase (Figma: 426-1550) */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Layout / Group Variations</Title>
                <Text style={{ marginBottom: 16, color: '#666', fontFamily: 'Inter_400Regular' }}>Demonstração de alinhamentos (Left, Center, Right) em container 328px</Text>
                
                <View style={{ gap: 24, width: 328, backgroundColor: '#fafafa', paddingVertical: 16 }}>
                    {/* Left Aligned */}
                    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'flex-start' }}>
                        <Chip label="Label" state="active" />
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="default" />
                    </View>

                    {/* Center Aligned */}
                    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'center' }}>
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="active" />
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="default" />
                    </View>

                    {/* Right Aligned */}
                    <View style={{ flexDirection: 'row', gap: 8, justifyContent: 'flex-end' }}>
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="default" />
                        <Chip label="Label" state="active" />
                    </View>
                </View>
            </View>
        </View>
    ),
};
