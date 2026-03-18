import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { RadioButton } from './RadioButton';
import { RadioGroup } from './RadioGroup';

const meta = {
    title: 'Components/RadioButton',
    component: RadioButton,
    argTypes: {
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        label: { control: 'text' },
        value: { control: 'text' },
        onPress: { action: 'pressed' },
    },
    parameters: {
        docs: {
            description: {
                component: 'RadioButton component for exclusive selections.',
            },
        },
    },
} satisfies Meta<typeof RadioButton>;

export default meta;

type Story = StoryObj<typeof meta>;

// Custom wrapper to hold state for the interactive Playground
const RadioWithState = (args: React.ComponentProps<typeof RadioButton>) => {
    const [checked, setChecked] = useState(args.checked || false);

    React.useEffect(() => {
        if (args.checked !== undefined) setChecked(args.checked);
    }, [args.checked]);

    return (
        <RadioButton
            {...args}
            checked={checked}
            onPress={(val) => {
                setChecked(!checked);
                args.onPress?.(val);
            }}
        />
    );
};

export const Default: Story = {
    args: {
        label: 'Pay with Credit Card',
        value: 'credit_card',
        disabled: false,
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <RadioWithState {...args} />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>States Showcase</Title>
                <View style={{ gap: 16 }}>
                    <RadioButton value="1" label="Default Unchecked" />
                    <RadioButton value="2" label="Default Checked" checked />
                    <RadioButton value="3" label="Disabled Unchecked" disabled />
                    <RadioButton value="4" label="Disabled Checked" disabled checked />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Group Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Radio Group (Column & Row)</Title>
                <View style={{ gap: 32 }}>
                    <RadioGroup
                        options={[
                            { label: 'Option A', value: 'a' },
                            { label: 'Option B', value: 'b' },
                            { label: 'Disabled Option', value: 'c', disabled: true },
                        ]}
                        defaultValue="a"
                    />

                    <RadioGroup
                        direction="row"
                        options={[
                            { label: 'Debit', value: 'debit' },
                            { label: 'Credit', value: 'credit' },
                            { label: 'PIX', value: 'pix' },
                        ]}
                        defaultValue="pix"
                    />
                </View>
            </View>
        </View>
    ),
};
