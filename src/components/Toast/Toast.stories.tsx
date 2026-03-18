import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Toast } from './Toast';

const meta = {
    title: 'Components/Toast',
    component: Toast,
    argTypes: {
        variant: {
            control: 'radio',
            options: ['error', 'success', 'warning'],
            description: 'The semantic state type of the toast',
        },
        title: { control: 'text' },
        description: { control: 'text' },
        onClose: { action: 'onClose clicked' },
    },
    parameters: {
        docs: {
            description: {
                component: 'Toast component serving as an Alert or Notification banner with colored variants based on Figma specifications.',
            },
        },
    },
} satisfies Meta<typeof Toast>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        variant: 'error',
        title: 'Error!',
        description: 'Que pena! Campo incorreto :(',
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <View style={{ backgroundColor: '#fafafa', padding: 16, borderRadius: 8 }}>
                    <Toast {...args} />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Variants Showcase</Title>
                <View style={{ gap: 16, width: 350 }}>
                    <Toast 
                        variant="error" 
                        title="Error!" 
                        description="Que pena! Campo incorreto :(" 
                    />
                    <Toast 
                        variant="success" 
                        title="sucess :D" 
                        description="Voce está fazendo tudo certo!" 
                    />
                    <Toast 
                        variant="warning" 
                        title="Atenção" 
                        description="Cuidado! Esqueceu de preencher o campo." 
                    />
                    
                    <View style={{ height: 1, backgroundColor: '#dadada', marginVertical: 8 }} />
                    <Title variant="title/s">Without Description</Title>
                    <Toast 
                        variant="success" 
                        title="Changes saved successfully!" 
                    />
                </View>
            </View>
        </View>
    ),
};
