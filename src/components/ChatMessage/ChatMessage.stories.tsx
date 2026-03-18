import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { View } from 'react-native';
import { ChatMessage } from './ChatMessage';

const meta = {
    title: 'Components/ChatMessage',
    component: ChatMessage,
    decorators: [
        (Story) => (
            <View style={{ padding: 20, flex: 1, backgroundColor: '#eaeaea' }}>
                <Story />
            </View>
        ),
    ],
} satisfies Meta<typeof ChatMessage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Receiver: Story = {
    args: {
        message: 'Olá! Bem-vindo à nossa banca virtual. Em que posso ajudar hoje?',
        position: 'left',
        avatarSource: 'https://i.pravatar.cc/150?u=thiago',
    },
};

export const Sender: Story = {
    args: {
        message: 'Estou procurando por tomates orgânicos frescos.',
        position: 'right',
        avatarSource: 'https://i.pravatar.cc/150?u=user',
    },
};

export const LongMessage: Story = {
    args: {
        message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        position: 'right',
        avatarSource: 'https://i.pravatar.cc/150?u=thiago',
    },
};

export const Conversation: Story = {
    args: {} as any,
    render: () => (
        <View style={{ gap: 16 }}>
            <ChatMessage 
                position="right" 
                message="Olá! Como posso ajudar?" 
                avatarSource="https://i.pravatar.cc/150?u=agent" 
            />
            <ChatMessage 
                position="left" 
                message="Oi, gostaria de saber o preço da alface." 
                avatarSource="https://i.pravatar.cc/150?u=customer" 
            />
            <ChatMessage 
                position="right" 
                message="Claro! A alface mimosa está R$ 3,50 a unidade." 
                avatarSource="https://i.pravatar.cc/150?u=agent" 
            />
        </View>
    )
};
