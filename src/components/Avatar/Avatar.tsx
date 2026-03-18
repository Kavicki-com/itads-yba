import React from 'react';
import styled from 'styled-components/native';
import { Text } from '../Text';

export type AvatarSize = 'Default' | 'Large';
export type AvatarOrientation = 'Horizontal' | 'Vertical';

export interface AvatarProps {
    /** Image source URI */
    source?: string;
    /** Label to display next to the image */
    label?: string;
    /** Orientation of the label relative to the image */
    orientation?: AvatarOrientation;
    /** Whether to show the label */
    showLabel?: boolean;
    /** Size variant of the image */
    size?: AvatarSize;
    /** ID for automated testing */
    testID?: string;
}

const Container = styled.View<{ $orientation: AvatarOrientation }>`
    flex-direction: ${(props: any) => props.$orientation === 'Vertical' ? 'column' : 'row'};
    align-items: center;
    justify-content: center;
    gap: ${(props: any) => props.theme.spacing.gap.xs || 4}px;
`;

const ImageContainer = styled.View<{ $size: AvatarSize }>`
    width: ${(props: any) => props.$size === 'Large' ? 56 : 40}px;
    height: ${(props: any) => props.$size === 'Large' ? 56 : 40}px;
    border-radius: ${(props: any) => props.$size === 'Large' ? 28 : 20}px;
    overflow: hidden;
    background-color: ${(props: any) => props.theme.colors.surface.grey};
`;

const StyledImage = styled.Image`
    width: 100%;
    height: 100%;
`;

const Label = styled(Text)`
    color: ${(props: any) => props.theme.colors.content.dark};
    font-size: ${(props: any) => props.theme.typography.sizes.m || 14}px;
`;

export const Avatar: React.FC<AvatarProps> = ({
    source,
    label,
    orientation = 'Horizontal',
    showLabel = true,
    size = 'Default',
    testID,
}) => {
    return (
        <Container $orientation={orientation} testID={testID}>
            <ImageContainer $size={size}>
                {!!source && (
                    <StyledImage 
                        source={{ uri: source }} 
                        resizeMode="cover" 
                    />
                )}
            </ImageContainer>
            {showLabel && !!label && (
                <Label variant="body/m">
                    {label}
                </Label>
            )}
        </Container>
    );
};
