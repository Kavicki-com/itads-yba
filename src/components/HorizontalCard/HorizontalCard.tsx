import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View, type PressableProps, type TextStyle, type ViewStyle } from 'react-native';
import { borderRadius, borderSize } from '../../theme/borders';
import { contentColors, surfaceColors } from '../../theme/colors';
import { gap, padding } from '../../theme/spacing';
import { textStyles, type TextStyleVariant } from '../../theme/textStyles';

export type HorizontalCardState = 'default' | 'active' | 'disable';
export type HorizontalCardContentAlign = 'center' | 'top';
export type HorizontalCardLayout = 'default' | 'market';

export interface HorizontalCardProps extends Omit<PressableProps, 'children' | 'style'> {
    title?: string;
    description?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    state?: HorizontalCardState;
    style?: any;
    titleVariant?: TextStyleVariant;
    descriptionVariant?: TextStyleVariant;
    titleNumberOfLines?: number;
    descriptionNumberOfLines?: number;
    contentAlign?: HorizontalCardContentAlign;
    layout?: HorizontalCardLayout;
    marketMinHeight?: number;
}

const styles = StyleSheet.create({
    containerBase: {
        borderStyle: 'solid',
        borderRadius: borderRadius.m,
        paddingLeft: padding.m,
        paddingRight: padding.m,
        paddingVertical: padding.m,
        flexDirection: 'row',
        alignItems: 'center',
        gap: gap.s,
    },
    textContainer: {
        flex: 1,
        flexDirection: 'column',
        gap: gap.s,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    textContainerTop: {
        justifyContent: 'flex-start',
    },
    iconContainer: {
        padding: padding.xs,
        justifyContent: 'center',
        alignItems: 'center',
    }
});

export const HorizontalCard: React.FC<HorizontalCardProps> = ({
    title,
    description,
    leftIcon,
    rightIcon,
    state = 'default',
    style,
    titleVariant = 'title/s',
    descriptionVariant = 'caption/m',
    titleNumberOfLines,
    descriptionNumberOfLines,
    contentAlign,
    layout = 'default',
    marketMinHeight,
    ...rest
}) => {
    const isDisable = state === 'disable';
    const isActive = state === 'active';
    const resolvedContentAlign = contentAlign ?? (layout === 'market' ? 'top' : 'center');
    // Round 7: market layout (BuyerFeed Feiras cards) deve mostrar o título inteiro,
    // sem reticências. Outros layouts (Settings menu, address rows) mantêm o clamp
    // de 1 linha pra preservar a aparência compacta.
    const resolvedTitleNumberOfLines =
        titleNumberOfLines ?? (layout === 'market' ? undefined : 1);

    const dynamicStyles = useMemo(() => {
        let bg: string = surfaceColors.standard;
        let borderColor: string = 'transparent';
        let borderWidth: number = 0;

        if (isDisable) {
            bg = surfaceColors.grey;
        } else if (isActive) {
            borderColor = contentColors.primary;
            borderWidth = borderSize.m;
        }

        const containerStyle: ViewStyle = {
            backgroundColor: bg,
            borderColor,
            borderWidth,
        };

        if (layout === 'market' && marketMinHeight !== undefined) {
            containerStyle.minHeight = marketMinHeight;
        }

        // D5.57: market cards align children to top of card (Figma shows
        // title sticking near the top, not vertical-center). Default
        // remains 'center' for non-market layouts.
        if (layout === 'market') {
            containerStyle.alignItems = 'flex-start';
        }

        if (!isActive && !isDisable) {
            containerStyle.shadowColor = '#1d1d1d';
            containerStyle.shadowOffset = { width: 0, height: 4 };
            containerStyle.shadowOpacity = 0.08;
            containerStyle.shadowRadius = 8;
            containerStyle.elevation = 2;
        }

        const textColor = isDisable ? contentColors.disable : isActive ? contentColors.primary : contentColors.dark;

        return {
            container: containerStyle,
            title: { color: textColor } as TextStyle,
            description: { color: textColor } as TextStyle,
        };
    }, [isActive, isDisable, layout, marketMinHeight]);

    return (
        <Pressable
            style={[styles.containerBase, dynamicStyles.container, style]}
            disabled={isDisable}
            {...rest}
        >
            {!!leftIcon && (
                <View style={styles.iconContainer}>
                    {leftIcon}
                </View>
            )}
            <View
                style={[
                    styles.textContainer,
                    resolvedContentAlign === 'top' ? styles.textContainerTop : undefined,
                ]}
                testID={rest.testID ? `${rest.testID}-content` : undefined}
            >
                {!!title && (
                    <Text
                        style={[textStyles[titleVariant], dynamicStyles.title]}
                        numberOfLines={resolvedTitleNumberOfLines}
                    >
                        {title}
                    </Text>
                )}
                {!!description && (
                    <Text
                        style={[textStyles[descriptionVariant], dynamicStyles.description]}
                        numberOfLines={descriptionNumberOfLines}
                    >
                        {description}
                    </Text>
                )}
            </View>
            {!!rightIcon && (
                <View style={styles.iconContainer}>
                    {rightIcon}
                </View>
            )}
        </Pressable>
    );
};
