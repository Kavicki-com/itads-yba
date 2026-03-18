import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Checkbox } from './Checkbox';
import { CheckboxGroup } from './CheckboxGroup';

const meta = {
    title: 'Components/Checkbox',
    component: Checkbox,
    argTypes: {
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        label: { control: 'text' },
        onChange: { action: 'changed' },
    },
    parameters: {
        docs: {
            description: {
                component: 'Checkbox atom component for multiple selection interactions.',
            },
        },
    },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

// Custom wrapper to hold state for the interactive Playground
const CheckboxWithState = (args: React.ComponentProps<typeof Checkbox>) => {
    const [checked, setChecked] = useState(args.checked || false);

    // Sycn external control changes
    React.useEffect(() => {
        if (args.checked !== undefined) setChecked(args.checked);
    }, [args.checked]);

    return (
        <Checkbox
            {...args}
            checked={checked}
            onChange={(val) => {
                setChecked(val);
                args.onChange?.(val);
            }}
        />
    );
};

export const Default: Story = {
    args: {
        label: 'Aceito os termos e condições',
        disabled: false,
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <CheckboxWithState {...args} />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>States Showcase</Title>
                <View style={{ gap: 16 }}>
                    <Checkbox label="Default Unchecked" />
                    <Checkbox label="Default Checked" defaultChecked />
                    <Checkbox label="Disabled Unchecked" disabled />
                    <Checkbox label="Disabled Checked" disabled defaultChecked />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Group Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Checkbox Group (Column & Row)</Title>
                <View style={{ gap: 32 }}>
                    <CheckboxGroup
                        options={[
                            { label: 'Option A', value: 'a' },
                            { label: 'Option B', value: 'b' },
                            { label: 'Disabled Option', value: 'c', disabled: true },
                        ]}
                        defaultValues={['a']}
                    />

                    <CheckboxGroup
                        direction="row"
                        options={[
                            { label: 'Apple', value: 'apple' },
                            { label: 'Banana', value: 'banana' },
                            { label: 'Orange', value: 'orange' },
                        ]}
                        defaultValues={['banana', 'apple']}
                    />
                </View>
            </View>
        </View>
    ),
};
