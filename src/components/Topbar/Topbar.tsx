import React from 'react';
import { StyleSheet, View, Text, ViewProps } from 'react-native';
import { surfaceColors, contentColors } from '../../theme/colors';
import { padding } from '../../theme/spacing';
import { borderRadius } from '../../theme/borders';
import { textStyles } from '../../theme/textStyles';

export type TopbarVariant = 'transparent' | 'surface';

export interface TopbarProps extends ViewProps {
    title?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    variant?: TopbarVariant;
}

const styles = StyleSheet.create({
    containerBase: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 40,
        paddingVertical: padding.s, // 8px
        paddingHorizontal: padding.s, // 8px
        width: '100%',
    },
    variantSurface: {
        backgroundColor: surfaceColors.standard,
        borderBottomLeftRadius: borderRadius.s, // 4px
        borderBottomRightRadius: borderRadius.s, // 4px
    },
    sideContainer: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        zIndex: 1,
    },
    leftSide: {
        left: padding.s,
    },
    rightSide: {
        right: padding.s,
    },
    title: {
        ...textStyles['title/xs'], // 14px bold
        color: contentColors.dark,
        textAlign: 'center',
        paddingHorizontal: 40, // Evita sobrepor texto em ícones absolutos caso seja longo
    },
    iconWrapper: {
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    }
});

export const Topbar: React.FC<TopbarProps> = ({
    title,
    leftIcon,
    rightIcon,
    variant = 'transparent',
    style,
    ...rest
}) => {
    return (
        <View 
            style={[
                styles.containerBase, 
                variant === 'surface' && styles.variantSurface,
                style
            ]} 
            {...rest}
        >
            {!!leftIcon && (
                <View style={[styles.sideContainer, styles.leftSide]}>
                    <View style={styles.iconWrapper}>
                        {leftIcon}
                    </View>
                </View>
            )}

            {!!title && (
                <Text style={styles.title} numberOfLines={1}>
                    {title}
                </Text>
            )}

            {!!rightIcon && (
                <View style={[styles.sideContainer, styles.rightSide]}>
                    <View style={styles.iconWrapper}>
                        {rightIcon}
                    </View>
                </View>
            )}
        </View>
    );
};
