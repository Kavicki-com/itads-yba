import type { Preview } from '@storybook/react';
import { ThemeProvider } from '../src/theme/ThemeProvider';

import { View } from 'react-native';

const preview: Preview = {
    parameters: {
        options: {
            storySort: {
                order: [
                    'Tokens',
                    ['Colors', 'Spacing', 'Typography'],
                    'Components',
                ],
            },
        },
        backgrounds: {
            default: 'light',
            values: [
                { name: 'light', value: '#eaeaea' },
                { name: 'dark', value: '#1f1f1f' },
            ],
        },
    },
    decorators: [
        (Story) => (
            <ThemeProvider>
                <View style={{ flex: 1, backgroundColor: '#eaeaea', padding: 20, minHeight: '100vh' as any }}>
                    <Story />
                </View>
            </ThemeProvider>
        ),
    ],
};

export default preview;
