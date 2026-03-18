import React, { useEffect } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import Animated, { 
    useAnimatedStyle, 
    useSharedValue, 
    withSpring, 
    interpolate,
    Extrapolate
} from 'react-native-reanimated';
import styled from 'styled-components/native';
import { Title } from '../Title';
import { Text } from '../Text';

export interface CreditCardProps {
    /** Card number formatted with spaces (e.g. '0000 0000 0000 0000') */
    cardNumber: string;
    /** CVV code (e.g. '123') */
    cvv: string;
    /** Expiry date (e.g. '12/26') */
    expiry: string;
    /** Whether the card is showing its back side */
    isFlipped?: boolean;
}

const CARD_WIDTH = 328;
const CARD_HEIGHT = 194;

const IMAGE_ELLIPSE_4 = "http://localhost:3845/assets/266e72cef73d58342ebc6e687890c8db6ccbd898.svg";
const IMAGE_ELLIPSE_3 = "http://localhost:3845/assets/1dfd4ef85e836d9126c971e3f606cdfef3789cf1.svg";

const Container = styled.View`
    width: ${CARD_WIDTH}px;
    height: ${CARD_HEIGHT}px;
    position: relative;
`;

const CardSide = styled(Animated.View)`
    width: 100%;
    height: 100%;
    position: absolute;
    background-color: ${(props: any) => props.theme.colors.surface.standard};
    border-radius: 24px;
    border-width: 1px;
    border-color: ${(props: any) => props.theme.colors.content.lightGrey};
    overflow: hidden;
    padding: ${(props: any) => props.theme.spacing.padding.l}px;
    backface-visibility: hidden;
`;

const BackgroundElement = styled(Image)`
    position: absolute;
    width: 290px;
    height: 290px;
`;

const FrontContent = styled.View`
    flex: 1;
    justify-content: flex-end;
`;

const BackContent = styled.View`
    flex: 1;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
`;

const DetailColumn = styled.View`
    gap: 4px;
`;

export const CreditCard: React.FC<CreditCardProps> = ({
    cardNumber,
    cvv,
    expiry,
    isFlipped = false,
}) => {
    const rotateValue = useSharedValue(0);

    useEffect(() => {
        rotateValue.value = withSpring(isFlipped ? 180 : 0, {
            damping: 15,
            stiffness: 90,
        });
    }, [isFlipped, rotateValue]);

    const frontAnimatedStyle = useAnimatedStyle(() => {
        const rotateY = interpolate(
            rotateValue.value,
            [0, 180],
            [0, 180],
            Extrapolate.CLAMP
        );
        return {
            transform: [{ rotateY: `${rotateY}deg` }],
        };
    }, [rotateValue]);

    const backAnimatedStyle = useAnimatedStyle(() => {
        const rotateY = interpolate(
            rotateValue.value,
            [0, 180],
            [180, 360],
            Extrapolate.CLAMP
        );
        return {
            transform: [{ rotateY: `${rotateY}deg` }],
        };
    }, [rotateValue]);

    return (
        <Container>
            {/* Front Side */}
            <CardSide style={frontAnimatedStyle}>
                <BackgroundElement 
                    source={{ uri: IMAGE_ELLIPSE_4 }} 
                    style={{ left: -79, top: -194 }} 
                />
                <BackgroundElement 
                    source={{ uri: IMAGE_ELLIPSE_3 }} 
                    style={{ left: 196, top: -121 }} 
                />
                <FrontContent>
                    <Text variant="body/m">{cardNumber}</Text>
                </FrontContent>
            </CardSide>

            {/* Back Side */}
            <CardSide style={backAnimatedStyle}>
                <BackgroundElement 
                    source={{ uri: IMAGE_ELLIPSE_4 }} 
                    style={{ left: -82, top: -150.5 }} 
                />
                <BackgroundElement 
                    source={{ uri: IMAGE_ELLIPSE_3 }} 
                    style={{ left: 182, top: -194 }} 
                />
                <BackContent>
                    <DetailColumn>
                        <Title variant="title/xs" color="#5f5f5f">Validade</Title>
                        <Text variant="body/m" color="#5f5f5f">{expiry}</Text>
                    </DetailColumn>
                    <DetailColumn style={{ alignItems: 'flex-end' }}>
                        <Title variant="title/xs" color="#5f5f5f">CVV</Title>
                        <Text variant="body/m" color="#5f5f5f">{cvv}</Text>
                    </DetailColumn>
                </BackContent>
            </CardSide>
        </Container>
    );
};
