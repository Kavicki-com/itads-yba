import React from 'react';
import type { Preview } from '@storybook/react';
import { ThemeProvider } from 'styled-components/native';
import { theme } from '../src/theme/theme';
import { useFonts } from 'expo-font';
import { 
  Inter_300Light, Inter_400Regular, Inter_500Medium, Inter_700Bold 
} from '@expo-google-fonts/inter';
import { 
  Montserrat_300Light, Montserrat_400Regular, Montserrat_500Medium, Montserrat_700Bold 
} from '@expo-google-fonts/montserrat';

const FontWrapper = ({ children }: { children: React.ReactNode }) => {
    const [loaded] = useFonts({
        Inter_300Light,
        Inter_400Regular,
        Inter_500Medium,
        Inter_700Bold,
        Montserrat_300Light,
        Montserrat_400Regular,
        Montserrat_500Medium,
        Montserrat_700Bold,
        Inter: Inter_400Regular,
        Montserrat: Montserrat_400Regular,
    });

    if (!loaded) return null;
    return <>{children}</>;
};

const preview: Preview = {
    parameters: {
        options: {
            storySort: {
                order: [
                    'Tokens',
                    ['Colors', 'Spacing', 'Typography', 'Primitives'],
                    'Components',
                ],
            },
        },
    },
    decorators: [
        (Story) => (
            <FontWrapper>
                <ThemeProvider theme={theme}>
                    <Story />
                </ThemeProvider>
            </FontWrapper>
        ),
    ],
};

export default preview;
