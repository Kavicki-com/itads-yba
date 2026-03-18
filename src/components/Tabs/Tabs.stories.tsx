import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Tab } from './Tab';

const meta = {
    title: 'Components/Tabs',
    component: Tab,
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
                component: 'Tab component used for navigation or view switching. Extracted from Figma "Tabs".',
            },
        },
    },
} satisfies Meta<typeof Tab>;

export default meta;

type Story = StoryObj<typeof meta>;

// Custom wrapper grouping tabs to show real usage
const TabsGroupWithState = () => {
    const [activeTab, setActiveTab] = useState('tab1');

    return (
        <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#dadada' }}>
            <Tab 
                label="Geral" 
                state={activeTab === 'tab1' ? 'active' : 'default'} 
                onPress={() => setActiveTab('tab1')} 
            />
            <Tab 
                label="Detalhes" 
                state={activeTab === 'tab2' ? 'active' : 'default'} 
                onPress={() => setActiveTab('tab2')} 
            />
            <Tab 
                label="Configurações (Disabled)" 
                state="disable" 
            />
        </View>
    );
};

export const Default: Story = {
    args: {
        label: 'Label',
        state: 'active',
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            {/* Playground */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#dadada', alignSelf: 'flex-start' }}>
                    <Tab {...args} />
                </View>
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Real Case Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Tabs Group Showcase</Title>
                <TabsGroupWithState />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            {/* Static States Showcase */}
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>States Showcase</Title>
                <View style={{ gap: 24, flexDirection: 'row', flexWrap: 'wrap', borderBottomWidth: 1, borderBottomColor: '#dadada' }}>
                    <Tab label="Label (Default)" state="default" />
                    <Tab label="Label (Active)" state="active" />
                    <Tab label="Label (Disable)" state="disable" />
                </View>
            </View>
        </View>
    ),
};
