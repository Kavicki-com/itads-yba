import React, { Children } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import styled from 'styled-components/native';

export interface CarouselProps {
    /** Up to 6 children components to be displayed in the carousel */
    children: React.ReactNode;
    /** Horizontal spacing between carousel items. Defaults to the DS small gap. */
    itemGap?: number;
    /** Width of each carousel item wrapper. Defaults to 240px. */
    itemWidth?: number;
    /** Horizontal padding inside the scroll content. Defaults to the DS xs padding. */
    contentPaddingHorizontal?: number;
    /** Optional style overrides for the scroll container */
    style?: any;
    /** ID for automated testing */
    testID?: string;
}

type CarouselScrollProps = {
    $contentPaddingHorizontal?: number;
    $itemGap?: number;
};

const StyledScrollView = styled.ScrollView.attrs<CarouselScrollProps>((props) => ({
    contentContainerStyle: {
        gap: props.$itemGap ?? props.theme.spacing.gap.s ?? 8,
        paddingHorizontal: props.$contentPaddingHorizontal ?? props.theme.spacing.padding.xs ?? 4,
        alignItems: 'flex-start', // Permite alturas diferentes se necessário, ou que cresçam conforme o conteúdo
    },
}))`
`;

const ItemWrapper = styled.View<{ $itemWidth: number }>`
    width: ${({ $itemWidth }) => $itemWidth}px;
`;

export const Carousel: React.FC<CarouselProps> = ({
    children,
    contentPaddingHorizontal,
    itemGap,
    itemWidth = 240,
    style,
    testID,
}) => {
    // Convert children to an array and limit to 6 items
    const childArray = Children.toArray(children).slice(0, 6);

    return (
        <View style={[{ width: '100%' }, style]} testID={testID}>
            <StyledScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                decelerationRate="fast"
                snapToAlignment="start"
                snapToInterval={itemWidth + (itemGap ?? 8)}
                $contentPaddingHorizontal={contentPaddingHorizontal}
                $itemGap={itemGap}
            >
                {childArray.map((child, index) => (
                    <ItemWrapper key={index} $itemWidth={itemWidth}>
                        {child}
                    </ItemWrapper>
                ))}
            </StyledScrollView>
        </View>
    );
};
