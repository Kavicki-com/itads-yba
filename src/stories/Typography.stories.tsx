/**
 * Typography Showcase Story
 *
 * Displays all typography tokens: families, weights, and sizes.
 */

import { ScrollView, StyleSheet, Text, View, type TextStyle } from 'react-native';
import { fontFamilies, fontSizes, fontWeights } from '../theme/typography';

// Pre-built arrays to avoid Object.entries on readonly objects (TS strict mode)
const familyEntries: Array<{ key: string; family: string }> = [
    { key: 'title', family: fontFamilies.title },
    { key: 'body', family: fontFamilies.body },
];

const weightEntries: Array<{ key: string; weight: TextStyle['fontWeight'] }> = [
    { key: 'light', weight: fontWeights.light },
    { key: 'regular', weight: fontWeights.regular },
    { key: 'medium', weight: fontWeights.medium },
    { key: 'bold', weight: fontWeights.bold },
];

const sizeEntries: Array<{ key: string; size: number }> = [
    { key: 's', size: fontSizes.s },
    { key: 'sm', size: fontSizes.sm },
    { key: 'm', size: fontSizes.m },
    { key: 'ms', size: fontSizes.ms },
    { key: 'ml', size: fontSizes.ml },
    { key: 'l', size: fontSizes.l },
    { key: 'xl', size: fontSizes.xl },
    { key: '2xl', size: fontSizes['2xl'] },
];

const TypographyShowcase = () => (
    <ScrollView style={styles.container}>
        <Text style={styles.sectionTitle}>Famílias Tipográficas</Text>
        {familyEntries.map(({ key, family }) => (
            <View key={key} style={styles.row}>
                <Text style={styles.label}>
                    {family} ({key})
                </Text>
                <Text style={[styles.sample, { fontFamily: family }]}>
                    Aa Bb Cc 1234 — Feira Livre
                </Text>
            </View>
        ))}

        <Text style={styles.sectionTitle}>Pesos (Font Weights)</Text>
        {weightEntries.map(({ key, weight }) => (
            <View key={key} style={styles.row}>
                <Text style={styles.label}>
                    {key} ({weight})
                </Text>
                <Text style={[styles.sample, { fontWeight: weight }]}>
                    Feira Livre — Varejo Digital
                </Text>
            </View>
        ))}

        <Text style={styles.sectionTitle}>Tamanhos (Font Sizes)</Text>
        {sizeEntries.map(({ key, size }) => (
            <View key={key} style={styles.sizeRow}>
                <Text style={styles.sizeLabel}>
                    {key} — {size}px
                </Text>
                <Text style={{ fontSize: size, color: '#1f1f1f' }}>
                    Texto de exemplo
                </Text>
            </View>
        ))}
    </ScrollView>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1f1f1f',
        marginTop: 24,
        marginBottom: 12,
    },
    row: {
        marginBottom: 16,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#dadada',
    },
    label: {
        fontSize: 12,
        color: '#7f7f7f',
        marginBottom: 4,
    },
    sample: {
        fontSize: 20,
        color: '#1f1f1f',
    },
    sizeRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 12,
        marginBottom: 12,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#dadada',
    },
    sizeLabel: {
        fontSize: 12,
        color: '#7f7f7f',
        width: 80,
    },
});

export default {
    title: 'Tokens/Typography',
    component: TypographyShowcase,
};

export const Default = () => <TypographyShowcase />;
