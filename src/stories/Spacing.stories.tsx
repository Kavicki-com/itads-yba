/**
 * Spacing Showcase Story
 *
 * Displays all spacing tokens: padding, gap, margin, and border scales.
 */

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { borderRadius, borderSize } from '../theme/borders';
import { gap, margin, padding } from '../theme/spacing';
import { primitiveSize } from '../theme/primitives';

const SpacingBlock = ({ size, label }: { size: number; label: string }) => (
    <View style={styles.blockRow}>
        <Text style={styles.blockLabel}>
            {label} — {size}px
        </Text>
        <View style={styles.blockOuter}>
            <View
                style={[
                    styles.block,
                    { width: size, height: 24 },
                ]}
            />
        </View>
    </View>
);

const SpacingGroup = ({ title, values }: { title: string; values: Record<string, number> }) => (
    <View style={styles.groupContainer}>
        <Text style={styles.groupTitle}>{title}</Text>
        {Object.entries(values).map(([key, size]) => (
            <SpacingBlock key={key} label={key} size={size} />
        ))}
    </View>
);

const RadiusPreview = ({ radiusKey, value }: { radiusKey: string; value: number }) => (
    <View style={styles.radiusItem}>
        <View style={[styles.radiusBox, { borderRadius: value }]} />
        <Text style={styles.blockLabel}>
            {radiusKey} — {value}px
        </Text>
    </View>
);

const SpacingShowcase = () => (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.sectionTitle}>Primitive Sizes</Text>
        <SpacingGroup title="Primitive Size Scale" values={primitiveSize as unknown as Record<string, number>} />

        <Text style={styles.sectionTitle}>Padding</Text>
        <SpacingGroup title="Padding Scale" values={padding} />

        <Text style={styles.sectionTitle}>Gap</Text>
        <SpacingGroup title="Gap Scale" values={gap} />

        <Text style={styles.sectionTitle}>Margin</Text>
        <SpacingGroup title="Margin Scale" values={margin} />

        <Text style={styles.sectionTitle}>Border Size</Text>
        <SpacingGroup title="Border Width" values={borderSize} />

        <Text style={styles.sectionTitle}>Border Radius</Text>
        <View style={styles.radiusRow}>
            {Object.entries(borderRadius).map(([key, value]) => (
                <RadiusPreview key={key} radiusKey={key} value={value} />
            ))}
        </View>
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
    groupContainer: {
        marginBottom: 16,
    },
    groupTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#5f5f5f',
        marginBottom: 8,
    },
    blockRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 8,
    },
    blockLabel: {
        fontSize: 12,
        color: '#7f7f7f',
        width: 100,
    },
    blockOuter: {
        flex: 1,
    },
    block: {
        backgroundColor: '#2a613d',
        borderRadius: 4,
    },
    radiusRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        marginTop: 8,
    },
    radiusItem: {
        alignItems: 'center',
        gap: 8,
    },
    radiusBox: {
        width: 64,
        height: 64,
        backgroundColor: '#2a613d',
    },
});

export default {
    title: 'Tokens/Spacing',
    component: SpacingShowcase,
};

export const Default = () => <SpacingShowcase />;
