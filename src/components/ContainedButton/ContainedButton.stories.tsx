import { Feather } from '@expo/vector-icons';
import type { StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { ContainedButton } from './ContainedButton';

const meta = {
    title: 'Components/ContainedButton',
    component: ContainedButton,
    argTypes: {
        size: {
            control: 'select',
            options: ['small', 'medium', 'large'],
        },
        iconLeftName: {
            control: 'select',
            options: ['none', 'plus', 'settings', 'user', 'mail', 'search'],
            name: 'iconLeft (Feather)',
        },
        iconRightName: {
            control: 'select',
            options: ['none', 'arrow-right', 'chevron-right', 'x', 'check', 'download'],
            name: 'iconRight (Feather)',
        },
        disabled: { control: 'boolean' },
        loading: { control: 'boolean' },
        label: { control: 'text' },
    },
} as any;

export default meta;
type Story = StoryObj<typeof meta>;

// Single unified story containing both the controls playground and visual showcase
export const Default: Story = {
    args: {
        label: 'Interactive Button',
        size: 'medium',
        disabled: false,
        loading: false,
        iconLeftName: 'none',
        iconRightName: 'none',
    } as any,
    render: (args: any) => {
        const leftIcon = args.iconLeftName && args.iconLeftName !== 'none' ? <Feather name={args.iconLeftName} /> : undefined;
        const rightIcon = args.iconRightName && args.iconRightName !== 'none' ? <Feather name={args.iconRightName} /> : undefined;

        const buttonArgs = { ...args, iconLeft: leftIcon, iconRight: rightIcon };

        return (
            <View style={{ gap: 40 }}>
                {/* Interactive Area */}
                <View style={{ padding: 24, gap: 16, backgroundColor: '#f0f0f0', borderRadius: 16 }}>
                    <Title variant="title/m">Playground (Use os Controls abaixo)</Title>
                    <View style={{ flexDirection: 'row', justifyContent: 'flex-start' }}>
                        <ContainedButton {...buttonArgs} />
                    </View>
                </View>

                {/* Showcase Area */}
                <View style={{ padding: 24, gap: 24, alignItems: 'flex-start' }}>
                    <Title variant="title/m">Showcase (Variações Estáticas)</Title>
                    <View style={{ gap: 8, width: '100%' }}>
                        <Title variant="title/s">Sizes</Title>
                        <ContainedButton label="Small Button" size="small" />
                        <ContainedButton label="Medium Button" size="medium" />
                        <ContainedButton label="Large Button" size="large" />
                    </View>

                    <View style={{ gap: 8, width: '100%' }}>
                        <Title variant="title/s">Icons</Title>
                        <ContainedButton label="Icon Left" iconLeft={<Feather name="plus" />} />
                        <ContainedButton label="Icon Right" iconRight={<Feather name="arrow-right" />} />
                        <ContainedButton label="Both Icons" iconLeft={<Feather name="settings" />} iconRight={<Feather name="chevron-right" />} />
                    </View>

                    <View style={{ gap: 8, width: '100%' }}>
                        <Title variant="title/s">States</Title>
                        <ContainedButton label="Default State" />
                        <ContainedButton label="Disabled State" disabled />
                        <ContainedButton label="Disabled (Loading)" disabled loading />
                    </View>
                </View>
            </View>
        );
    },
};
