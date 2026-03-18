/**
 * Color Palette Showcase Story
 *
 * Displays all primitive and semantic color tokens
 * for visual reference and design verification.
 */

import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { background, contentColors, surfaceColors } from '../theme/colors';
import {
    primitiveBlue,
    primitiveGreen,
    primitiveLime,
    primitiveNeutral,
    primitiveOrange,
    primitiveRed,
    primitiveYellow,
} from '../theme/primitives';

const ColorSwatch = ({ color, label }: { color: string; label: string }) => (
    <View style={styles.swatchContainer}>
        <View style={[styles.swatch, { backgroundColor: color }]} />
        <Text style={styles.swatchLabel}>{label}</Text>
        <Text style={styles.swatchHex}>{color}</Text>
    </View>
);

const ColorGroup = ({ title, colors }: { title: string; colors: Record<string, string> }) => (
    <View style={styles.groupContainer}>
        <Text style={styles.groupTitle}>{title}</Text>
        <View style={styles.swatchRow}>
            {Object.entries(colors).map(([key, value]) => (
                <ColorSwatch key={key} label={key} color={value} />
            ))}
        </View>
    </View>
);


const palettes = [
    { name: 'Lime', colors: primitiveLime },
    { name: 'Yellow', colors: primitiveYellow },
    { name: 'Neutral', colors: primitiveNeutral },
    { name: 'Orange', colors: primitiveOrange },
    { name: 'Red', colors: primitiveRed },
    { name: 'Green', colors: primitiveGreen },
    { name: 'Blue', colors: primitiveBlue },
] as const;

const ColorPalette = () => (
    <ScrollView 
        style={styles.container} 
        contentContainerStyle={{ paddingBottom: 40 }}
    >
        <Text style={styles.sectionTitle}>Background</Text>
        <ColorSwatch label="background" color={background} />

        <Text style={styles.sectionTitle}>Cores Primitivas</Text>
        {palettes.map(({ name, colors }) => (
            <ColorGroup
                key={name}
                title={name}
                colors={colors as unknown as Record<string, string>}
            />
        ))}

        <Text style={styles.sectionTitle}>Surface Colors</Text>
        <ColorGroup title="Surface" colors={surfaceColors as unknown as Record<string, string>} />

        <Text style={styles.sectionTitle}>Content Colors</Text>
        <ColorGroup title="Content" colors={contentColors as unknown as Record<string, string>} />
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
        marginBottom: 20,
    },
    groupTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#5f5f5f',
        marginBottom: 8,
    },
    swatchRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    swatchContainer: {
        alignItems: 'center',
        marginBottom: 8,
    },
    swatch: {
        width: 56,
        height: 56,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#dadada',
    },
    swatchLabel: {
        fontSize: 10,
        fontWeight: '500',
        color: '#1f1f1f',
        marginTop: 4,
    },
    swatchHex: {
        fontSize: 8,
        color: '#7f7f7f',
    },
});

export default {
    title: 'Tokens/Colors',
    component: ColorPalette,
};

export const Default = () => <ColorPalette />;
