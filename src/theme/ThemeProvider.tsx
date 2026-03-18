/**
 * Theme Provider
 *
 * Wraps the application with styled-components ThemeProvider,
 * injecting the design system theme into all styled components.
 */

import React from 'react';
import { ThemeProvider as SCThemeProvider } from 'styled-components/native';
import { theme } from './theme';

interface ThemeProviderProps {
    children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
    return <SCThemeProvider theme={theme}>{children}</SCThemeProvider>;
};
