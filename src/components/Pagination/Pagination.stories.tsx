import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { Title } from '../Title';
import { Text } from '../Text';
import { Pagination } from './Pagination';

const meta = {
    title: 'Components/Pagination',
    component: Pagination,
    argTypes: {
        currentPage: { control: 'number' },
        totalPages: { control: 'number' },
    },
    parameters: {
        docs: {
            description: {
                component: 'Pagination component for navigating through multi-page content. Based on Figma node 124:1184.',
            },
        },
    },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

const PaginationWithState = (args: any) => {
    const [page, setPage] = useState(args.currentPage || 1);
    
    // Sync with controls
    React.useEffect(() => {
        setPage(args.currentPage);
    }, [args.currentPage]);

    return (
        <Pagination 
            {...args} 
            currentPage={page} 
            onPageChange={(p: number) => {
                setPage(p);
                args.onPageChange?.(p);
            }} 
        />
    );
};

export const Default: Story = {
    args: {
        currentPage: 1,
        totalPages: 10,
        onPageChange: () => {},
    },
    render: (args) => (
        <View style={{ gap: 40, padding: 20 }}>
            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Playground</Title>
                <PaginationWithState {...args} />
            </View>

            <View style={{ height: 1, backgroundColor: '#dadada' }} />

            <View>
                <Title variant="title/m" style={{ marginBottom: 16 }}>Variants Showcase</Title>
                
                <View style={{ gap: 24 }}>
                    <View>
                        <Text variant="body/s" style={{ marginBottom: 8 }}>Beginning (Page 1 of 10)</Text>
                        <Pagination currentPage={1} totalPages={10} onPageChange={() => {}} />
                    </View>

                    <View>
                        <Text variant="body/s" style={{ marginBottom: 8 }}>Middle (Page 5 of 10)</Text>
                        <Pagination currentPage={5} totalPages={10} onPageChange={() => {}} />
                    </View>

                    <View>
                        <Text variant="body/s" style={{ marginBottom: 8 }}>End (Page 10 of 10)</Text>
                        <Pagination currentPage={10} totalPages={10} onPageChange={() => {}} />
                    </View>

                    <View>
                        <Text variant="body/s" style={{ marginBottom: 8 }}>Few Pages (1 of 3)</Text>
                        <Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />
                    </View>
                </View>
            </View>
        </View>
    ),
};
