import React, { Children } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import styled from 'styled-components/native';

export interface CarouselProps {
    /** Up to 6 children components to be displayed in the carousel */
    children: React.ReactNode;
    /** Optional style overrides for the scroll container */
    style?: any;
    /** ID for automated testing */
    testID?: string;
}

const StyledScrollView = styled.ScrollView.attrs((props: any) => ({
    contentContainerStyle: {
        gap: props.theme.spacing.gap.s || 8,
        paddingHorizontal: props.theme.spacing.padding.xs || 4,
        alignItems: 'flex-start', // Permite alturas diferentes se necessário, ou que cresçam conforme o conteúdo
    },
}))`
`;

const ItemWrapper = styled.View`
    width: 240px;
`;

export const Carousel: React.FC<CarouselProps> = ({
    children,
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
                snapToInterval={248} // 240 width + 8 gap
            >
                {childArray.map((child, index) => (
                    <ItemWrapper key={index}>
                        {child}
                    </ItemWrapper>
                ))}
            </StyledScrollView>
        </View>
    );
};
