import React from 'react';
import styled, { useTheme } from 'styled-components/native';
import Svg, { Path } from 'react-native-svg';

export interface RatingStarProps {
    /** The state of the star (filled or empty) */
    state?: 'empty' | 'full';
    /** The size of the star */
    size?: 'Default' | 'small';
}

const Container = styled.View<{ $size: 'Default' | 'small' }>`
    align-items: center;
    justify-content: center;
    width: ${(props: any) => (props.$size === 'small' ? 16 : 24)}px;
    height: ${(props: any) => (props.$size === 'small' ? 16 : 24)}px;
`;

export const RatingStar = ({
    state = 'empty',
    size = 'Default',
}: RatingStarProps) => {
    const theme = useTheme();

    const isSmall = size === 'small';
    const isFull = state === 'full';
    
    // Pixel perfect sizes
    const iconWidth = isSmall ? 16 : 24;
    const iconHeight = isSmall ? 16 : 24;

    const strokeColor = theme.colors.content.secondary || '#e97700'; // Figma empty stroke #E97700
    // The Figma full star fill color is explicitly #FF9200 but let's derive it or hardcode to match Figma perfectly:
    const fillColor = isFull ? '#ff9200' : 'transparent'; 

    const svgPath = "M10.4608 0.831672C10.6045 0.389443 11.2301 0.389443 11.3738 0.831672L13.5037 7.38681C13.5679 7.58458 13.7522 7.71848 13.9602 7.71848H20.8527C21.3176 7.71848 21.511 8.3135 21.1348 8.58681L15.5587 12.6381C15.3904 12.7603 15.32 12.977 15.3843 13.1748L17.5142 19.7299C17.6579 20.1721 17.1517 20.5399 16.7755 20.2666L11.1994 16.2153C11.0312 16.093 10.8034 16.093 10.6351 16.2153L5.059 20.2666C4.68281 20.5399 4.17666 20.1721 4.32035 19.7299L6.45025 13.1748C6.51451 12.977 6.44411 12.7603 6.27588 12.6381L0.699742 8.58681C0.323559 8.3135 0.516891 7.71848 0.981878 7.71848H7.87436C8.08231 7.71848 8.26661 7.58458 8.33087 7.38681L10.4608 0.831672Z";

    return (
        <Container $size={size}>
            <Svg 
                width="100%" 
                height="100%" 
                viewBox="0 0 22 21" 
                fill="none" 
            >
                <Path 
                    d={svgPath}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isFull ? "0.5" : "1"} 
                    /* Adding a tiny strokeWidth on full to match Figma's exact edge thickness if it has one */
                />
            </Svg>
        </Container>
    );
};
