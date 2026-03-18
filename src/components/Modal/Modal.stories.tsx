import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { View, Text } from 'react-native';
import { ThemeProvider } from '../../theme/ThemeProvider';

const meta = {
    title: 'Components/Modal',
    component: Modal,
    decorators: [
        (Story) => (
            <ThemeProvider>
                <View style={{ padding: 40, flex: 1, backgroundColor: '#f0f0f0', alignItems: 'center' }}>
                    <Story />
                </View>
            </ThemeProvider>
        ),
    ],
    argTypes: {
        variant: {
            control: 'select',
            options: ['success', 'error'],
        },
        title: { control: 'text' },
        description: { control: 'text' },
        loading: { control: 'boolean' },
    },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        variant: 'error',
        title: 'EXCLUIR',
        description: 'Essa ação é irreversível deseja continuar?',
        confirmLabel: 'Sim',
        cancelLabel: 'Não',
    },
    render: (args) => (
        <View style={{ gap: 60, alignItems: 'center' }}>
            {/* 1. Playground */}
            <View style={{ gap: 12, alignItems: 'center' }}>
                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#333' }}>Playground</Text>
                <Modal {...args} onConfirm={() => alert('Confirmado!')} onCancel={() => alert('Cancelado!')} />
            </View>

            {/* 2. Showcase */}
            <View style={{ gap: 24, alignItems: 'center' }}>
                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#333' }}>Showcase (Variantes)</Text>
                
                <View style={{ gap: 40, alignItems: 'center' }}>
                    <View style={{ gap: 8, alignItems: 'center' }}>
                        <Text style={{ fontSize: 12, color: '#666' }}>Variante: Error (Confirmação Crítica)</Text>
                        <Modal 
                            variant="error"
                            title="EXCLUIR"
                            description="Essa ação é irreversível deseja continuar?"
                            onConfirm={() => {}}
                            onCancel={() => {}}
                        />
                    </View>

                    <View style={{ gap: 8, alignItems: 'center' }}>
                        <Text style={{ fontSize: 12, color: '#666' }}>Variante: Success (Sucesso Informativo)</Text>
                        <Modal 
                            variant="success"
                            title="sucesso!"
                            description="Seu cadastro foi realizado com sucesso"
                            confirmLabel="Continuar"
                            onConfirm={() => {}}
                        />
                    </View>

                    <View style={{ gap: 8, alignItems: 'center' }}>
                        <Text style={{ fontSize: 12, color: '#666' }}>Estado: Loading em Processamento</Text>
                        <Modal 
                            variant="error"
                            title="AGUARDE"
                            description="Estamos processando sua solicitação de exclusão..."
                            loading={true}
                            onConfirm={() => {}}
                        />
                    </View>
                </View>
            </View>
        </View>
    )
};
