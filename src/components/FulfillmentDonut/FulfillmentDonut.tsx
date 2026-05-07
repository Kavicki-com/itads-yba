import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';

export interface FulfillmentDonutProps {
    deliveries: number;
    pickups: number;
    centerLabel: string;
    deliveriesColor?: string;
    pickupsColor?: string;
    deliveriesLabel?: string;
    pickupsLabel?: string;
    radius?: number;
    innerRadius?: number;
}

export const FulfillmentDonut = ({
    deliveries,
    pickups,
    centerLabel,
    deliveriesColor = '#FF9200',
    pickupsColor = '#2A613D',
    deliveriesLabel = 'Entregas',
    pickupsLabel = 'Retiradas',
    radius = 130,
    innerRadius = 88,
}: FulfillmentDonutProps) => {
    const data = [
        { value: pickups, color: pickupsColor },
        { value: deliveries, color: deliveriesColor },
    ];

    return (
        <View style={styles.shell}>
            <PieChart
                donut
                radius={radius}
                innerRadius={innerRadius}
                data={data}
                centerLabelComponent={() => (
                    <Text style={styles.centerLabel}>{centerLabel}</Text>
                )}
            />
            <View style={styles.legend}>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: pickupsColor }]} />
                    <Text style={styles.legendLabel}>{pickupsLabel}</Text>
                </View>
                <View style={styles.legendItem}>
                    <View
                        style={[styles.legendDot, { backgroundColor: deliveriesColor }]}
                    />
                    <Text style={styles.legendLabel}>{deliveriesLabel}</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    centerLabel: {
        color: '#1f1f1f',
        fontFamily: 'Montserrat',
        fontSize: 24,
        fontWeight: '700',
    },
    legend: {
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center',
    },
    legendDot: {
        height: 12,
        width: 12,
    },
    legendItem: {
        alignItems: 'center',
        flexDirection: 'row',
        gap: 4,
        paddingHorizontal: 4,
        paddingVertical: 4,
    },
    legendLabel: {
        color: '#1f1f1f',
        fontFamily: 'Inter',
        fontSize: 12,
    },
    shell: {
        alignItems: 'center',
        flex: 1,
        gap: 8,
        justifyContent: 'center',
    },
});
