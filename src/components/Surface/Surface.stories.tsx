import { View } from 'react-native';
import { Text } from '../Text';
import { Surface } from './Surface';

export default {
    title: 'Components/Surface',
    component: Surface,
};

export const Default = () => (
    <View style={{ padding: 24, gap: 16, backgroundColor: '#f5f5f5' }}>
        <Surface variant="standard" padding="m" radius="m">
            <Text>Surface Standard</Text>
        </Surface>
        <Surface variant="primary" padding="m" radius="m">
            <Text color="#fafafa">Surface Primary</Text>
        </Surface>
        <Surface variant="primaryLight" padding="m" radius="m">
            <Text>Surface Primary Light</Text>
        </Surface>
        <Surface variant="secondary" padding="m" radius="m">
            <Text color="#fafafa">Surface Secondary</Text>
        </Surface>
        <Surface variant="secondaryLight" padding="m" radius="m">
            <Text>Surface Secondary Light</Text>
        </Surface>
        <Surface variant="error" padding="m" radius="m">
            <Text color="#fafafa">Surface Error</Text>
        </Surface>
        <Surface variant="success" padding="m" radius="m">
            <Text color="#fafafa">Surface Success</Text>
        </Surface>
        <Surface variant="warning" padding="m" radius="m">
            <Text color="#fafafa">Surface Warning</Text>
        </Surface>
        <Surface variant="info" padding="m" radius="m">
            <Text color="#fafafa">Surface Info</Text>
        </Surface>
        <Surface variant="grey" padding="l" radius="l">
            <Text>Surface Grey (large padding + radius)</Text>
        </Surface>
    </View>
);
