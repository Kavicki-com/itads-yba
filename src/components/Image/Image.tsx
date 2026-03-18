import React from 'react';
import { Image as RNImage, ImageProps as RNImageProps } from 'react-native';
import styled from 'styled-components/native';

export interface ImageProps {
    /** Width as a number (pixels) or string (e.g. '100%') */
    width?: number | string;
    /** Height as a number (pixels) or string (e.g. '100%') */
    height?: number | string;
    /** Source for the image (can be a direct URI string or require) */
    source?: RNImageProps['source'] | string;
    /** How the image should be resized to fit its container */
    resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
    /** ID for automated testing */
    testID?: string;
}

const Wrapper = styled.View<{ $w: number | string, $h: number | string }>`
    width: ${(props: any) => (typeof props.$w === 'number' ? `${props.$w}px` : props.$w)};
    height: ${(props: any) => (typeof props.$h === 'number' ? `${props.$h}px` : props.$h)};
    align-items: center;
    justify-content: center;
    position: relative;
    background-color: ${(props: any) => props.theme.colors.surface.standard};
`;

/**
 * Simplified Image component.
 * Exposes only the essential props: width, height, source, resizeMode, and testID.
 */
export const Image = ({
    width = '100%',
    height = '100%',
    source,
    resizeMode = 'cover',
    testID,
}: ImageProps) => {

    const resolveSource = (): RNImageProps['source'] => {
        if (!source) return { uri: '' };
        if (typeof source === 'string') return { uri: source };
        return source as RNImageProps['source'];
    };

    return (
        <Wrapper $w={width} $h={height} testID={testID}>
            <RNImage
                source={resolveSource()}
                resizeMode={resizeMode}
                style={{ width: '100%', height: '100%' }}
            />
        </Wrapper>
    );
};
