import type { StorybookConfig } from '@storybook/react-webpack5';

const config: StorybookConfig = {
    stories: [
        '../src/**/*.stories.@(ts|tsx)',
    ],
    addons: [
        '@storybook/addon-essentials',
        '@storybook/addon-react-native-web',
    ],
    framework: {
        name: '@storybook/react-webpack5',
        options: {},
    },
    typescript: {
        reactDocgen: 'react-docgen-typescript',
        reactDocgenTypescriptOptions: {
            compilerOptions: {
                allowSyntheticDefaultImports: false,
                esModuleInterop: false,
            },
            propFilter: () => true,
        },
    },
    webpackFinal: async (config) => {
        if (!config.module) config.module = { rules: [] };
        if (!config.module.rules) config.module.rules = [];

        config.module.rules.push({
            test: /\.ttf$/,
            type: 'asset/resource',
            include: /node_modules\/@expo\/vector-icons/,
        });

        return config;
    },
};

export default config;
