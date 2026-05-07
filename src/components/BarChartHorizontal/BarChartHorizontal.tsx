import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Polygon, Rect } from 'react-native-svg';

export interface BarChartHorizontalItem {
    label: string;
    value: number;
    color: string;
}

export interface BarChartHorizontalProps {
    items: BarChartHorizontalItem[];
    maxValue?: number;
    height?: number;
    width?: number;
    showLegend?: boolean;
}

const Y_LABEL_WIDTH = 72;
const TICKS = [0, 20, 40, 60, 80, 100];
const BAR_THICKNESS = 12;
const TICK_LABEL_WIDTH = 24;

/**
 * Faithful port of Figma node 308:20644 — Marketer Dashboard "Seus produtos
 * mais vendidos" BarLineChart. Renders top scale, left labels, vertical
 * gridlines, horizontal bars with a white overlay on the leading half (the
 * Figma `barOverlay` highlight), and a colored-dot legend.
 */
export const BarChartHorizontal = ({
    items,
    maxValue = 100,
    height = 156,
    width = 296,
    showLegend = true,
}: BarChartHorizontalProps) => {
    const chartWidth = Math.max(width - Y_LABEL_WIDTH, 80);
    const tickGap = chartWidth / (TICKS.length - 1);
    const rowHeight = items.length > 0 ? height / items.length : height;

    return (
        <View style={[styles.shell, { width }]}>
            <View style={[styles.scaleRow, { paddingLeft: Y_LABEL_WIDTH }]}>
                {TICKS.map((tick) => (
                    <Text key={tick} style={styles.tickLabel}>
                        {tick}
                    </Text>
                ))}
            </View>

            <View style={styles.body}>
                <View style={[styles.yLabels, { width: Y_LABEL_WIDTH, height }]}>
                    {items.map((item) => (
                        <View key={item.label} style={styles.yLabelCell}>
                            <Text numberOfLines={1} style={styles.yLabelText}>
                                {item.label}
                            </Text>
                        </View>
                    ))}
                </View>

                <Svg width={chartWidth} height={height}>
                    {TICKS.map((_, index) => (
                        <Line
                            key={`grid-${index}`}
                            x1={index * tickGap}
                            x2={index * tickGap}
                            y1={0}
                            y2={height - 1}
                            stroke={index === 0 ? 'rgba(0, 0, 26, 0.45)' : 'rgba(0, 0, 26, 0.18)'}
                            strokeWidth={index === 0 ? 1 : 0.5}
                            strokeDasharray={index === 0 ? undefined : '2 3'}
                        />
                    ))}

                    <Line
                        x1={0}
                        x2={chartWidth}
                        y1={height - 1}
                        y2={height - 1}
                        stroke="rgba(0, 0, 26, 0.3)"
                        strokeWidth={1}
                    />

                    {items.map((_, index) => (
                        <Line
                            key={`hline-${index}`}
                            x1={0}
                            x2={chartWidth}
                            y1={(index + 1) * rowHeight}
                            y2={(index + 1) * rowHeight}
                            stroke="rgba(0, 0, 26, 0.18)"
                            strokeWidth={0.5}
                            strokeDasharray="2 3"
                        />
                    ))}

                    {items.map((item, index) => {
                        const barWidth = Math.max(
                            (item.value / maxValue) * chartWidth,
                            BAR_THICKNESS,
                        );
                        const y = index * rowHeight + (rowHeight - BAR_THICKNESS) / 2;
                        const tipHalfX = 3;
                        const tipHalfY = 6;
                        const tipCx = Math.min(barWidth, chartWidth - tipHalfX);
                        const tipCy = y + BAR_THICKNESS / 2;
                        const diamondPoints = [
                            `${tipCx},${tipCy - tipHalfY}`,
                            `${tipCx + tipHalfX},${tipCy}`,
                            `${tipCx},${tipCy + tipHalfY}`,
                            `${tipCx - tipHalfX},${tipCy}`,
                        ].join(' ');
                        return (
                            <React.Fragment key={item.label}>
                                <Rect
                                    x={0}
                                    y={y}
                                    width={chartWidth}
                                    height={BAR_THICKNESS}
                                    fill="rgba(214, 219, 237, 0.4)"
                                    opacity={0.8}
                                />
                                <Rect
                                    x={0}
                                    y={y}
                                    width={barWidth}
                                    height={BAR_THICKNESS}
                                    fill={item.color}
                                    opacity={0.7}
                                />
                                <Rect
                                    x={2}
                                    y={y + 1}
                                    width={Math.max(barWidth - 4, 0)}
                                    height={3}
                                    fill="rgba(255, 255, 255, 0.55)"
                                    rx={1.5}
                                />
                                <Polygon
                                    points={diamondPoints}
                                    fill={item.color}
                                />
                            </React.Fragment>
                        );
                    })}
                </Svg>
            </View>

            {showLegend ? (
                <View style={styles.legend}>
                    {items.map((item) => (
                        <View key={item.label} style={styles.legendItem}>
                            <View
                                style={[
                                    styles.legendDot,
                                    { backgroundColor: item.color },
                                ]}
                            />
                            <Text style={styles.legendLabel}>{item.label}</Text>
                        </View>
                    ))}
                </View>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    body: {
        flexDirection: 'row',
    },
    legend: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    legendDot: {
        borderColor: '#ffffff',
        borderWidth: 1,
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
        color: '#5f5f5f',
        fontFamily: 'Inter',
        fontSize: 12,
    },
    scaleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    shell: {
        gap: 12,
    },
    tickLabel: {
        color: '#5f5f5f',
        fontFamily: 'Inter',
        fontSize: 12,
        textAlign: 'center',
        width: TICK_LABEL_WIDTH,
    },
    yLabelCell: {
        alignItems: 'flex-end',
        flex: 1,
        justifyContent: 'center',
        paddingRight: 4,
    },
    yLabelText: {
        color: '#5f5f5f',
        fontFamily: 'Inter',
        fontSize: 12,
    },
    yLabels: {
        flexDirection: 'column',
    },
});
