import React from 'react';
import { View, Image } from 'react-native';
import styled from 'styled-components/native';
import QRCodeSVG from 'react-native-qrcode-svg';

export interface QRCodeProps {
    /** The value to be encoded in the QR code */
    value: string;
    /** Size of the QR code itself (default 157.5 to fit Figma) */
    size?: number;
    /** ID for automated testing */
    testID?: string;
}

const IMG_BACKGROUND = "http://localhost:3845/assets/f666941324fe3b4ea6fde236485caeedaa827e20.svg";

const Container = styled.View`
    width: 180px;
    height: 180px;
    background-color: ${(props: any) => props.theme.colors.surface.standard};
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
`;

const BackgroundBorder = styled(Image)`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
`;

/**
 * QRCode component that generates a dynamic QR code based on the provided value.
 * Matches the design system's specific border and size.
 */
export const QRCode: React.FC<QRCodeProps> = ({
    value,
    size = 157.5,
    testID,
}) => {
    return (
        <Container testID={testID}>
            <BackgroundBorder source={{ uri: IMG_BACKGROUND }} resizeMode="contain" />
            <View style={{ zIndex: 1 }}>
                <QRCodeSVG
                    value={value || ' '}
                    size={size}
                    backgroundColor="transparent"
                />
            </View>
        </Container>
    );
};
