import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Accordion } from './Accordion';
import { View, Text } from 'react-native';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { useTheme } from 'styled-components/native';

const meta = {
    title: 'Components/Accordion',
    component: Accordion,
    decorators: [
        (Story) => (
            <ThemeProvider>
                <View style={{ padding: 20, flex: 1, backgroundColor: '#f0f0f0' }}>
                    <Story />
                </View>
            </ThemeProvider>
        ),
    ],
    argTypes: {
        title: { control: 'text' },
        defaultExpanded: { control: 'boolean' },
        iconPosition: {
            control: 'select',
            options: ['left', 'right'],
        },
        disabled: { control: 'boolean' },
    },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        title: 'Accordion da itads-yba',
        children: 'Este é o conteúdo do accordion. Ele pode conter textos, imagens ou qualquer outro componente React Native. O design segue o padrão premium da biblioteca.',
        iconPosition: 'right',
    },
    render: function AccordionStory(args) {
        const theme = useTheme();

        return (
            <View style={{ gap: 40 }}>
                {/* 1. Playground */}
                <View style={{ gap: 12 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#333' }}>Playground</Text>
                    <Accordion {...args} />
                </View>

                {/* 2. Showcase */}
                <View style={{ gap: 16 }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#333' }}>Showcase (Permutações)</Text>
                    
                    <View style={{ gap: 12 }}>
                        <Text style={{ fontSize: 12, color: '#666' }}>Padrão (Ícone Direita)</Text>
                        <Accordion title="Standard Right Icon" iconPosition="right">
                            <Text>Conteúdo visível quando expandido.</Text>
                        </Accordion>

                        <Text style={{ fontSize: 12, color: '#666' }}>Ícone Esquerda</Text>
                        <Accordion title="Left Icon Position" iconPosition="left">
                            <Text>Conteúdo visível quando expandido.</Text>
                        </Accordion>

                        <Text style={{ fontSize: 12, color: '#666' }}>Expandido por Padrão</Text>
                        <Accordion title="Initially Expanded" defaultExpanded>
                            <Text>Este accordion já nasceu aberto.</Text>
                        </Accordion>

                        <Text style={{ fontSize: 12, color: '#666' }}>Desabilitado</Text>
                        <Accordion title="Disabled Accordion" disabled>
                            <Text>Não deve ser possível abrir este.</Text>
                        </Accordion>

                        <Text style={{ fontSize: 12, color: '#666' }}>Custom Content (Complexo)</Text>
                        <Accordion title="Complex Content Example">
                            <View style={{ gap: 8, padding: 4 }}>
                                <View style={{ height: 60, backgroundColor: theme.colors.surface.primaryLight, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={{ color: theme.colors.content.primary }}>Custom Inner Box</Text>
                                </View>
                                <Text style={{ color: theme.colors.content.medium }}>
                                    Você pode injetar qualquer estrutura de views aqui dentro de forma transparente.
                                </Text>
                            </View>
                        </Accordion>
                    </View>
                </View>
            </View>
        );
    }
};
