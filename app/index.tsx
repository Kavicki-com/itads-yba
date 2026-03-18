/**
 * Home Screen
 *
 * Simple index screen for the design system showcase app.
 * The main interaction happens via Storybook.
 */

import { theme } from '@/src/theme';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <Text style={[styles.title, { color: theme.colors.content.dark }]}>
                itads-yba
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.content.medium }]}>
                Design System — Feira Livre
            </Text>
            <View style={[styles.badge, { backgroundColor: theme.colors.surface.primary }]}>
                <Text style={[styles.badgeText, { color: theme.colors.content.light }]}>
                    Expo SDK 55 • React Native 0.83
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
    },
    subtitle: {
        fontSize: 16,
        marginTop: 8,
    },
    badge: {
        marginTop: 24,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '500',
    },
});
