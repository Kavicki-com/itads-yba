import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View, type PressableProps, type TextStyle, type ViewStyle } from 'react-native';
import { borderRadius, borderSize } from '../../theme/borders';
import { contentColors, surfaceColors } from '../../theme/colors';
import { gap, padding } from '../../theme/spacing';
import { textStyles } from '../../theme/textStyles';

export type HorizontalCardState = 'default' | 'active' | 'disable';

export interface HorizontalCardProps extends Omit<PressableProps, 'children' | 'style'> {
    title?: string;
    description?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    state?: HorizontalCardState;
    style?: any;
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
    titleBase: {
        ...textStyles['title/s'],
    },
    descriptionBase: {
        ...textStyles['caption/m'],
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
    ...rest
}) => {
    const isDisable = state === 'disable';
    const isActive = state === 'active';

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
    }, [isActive, isDisable]);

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
            <View style={styles.textContainer}>
                {!!title && (
                    <Text style={[styles.titleBase, dynamicStyles.title]} numberOfLines={1}>
                        {title}
                    </Text>
                )}
                {!!description && (
                    <Text style={[styles.descriptionBase, dynamicStyles.description]}>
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
