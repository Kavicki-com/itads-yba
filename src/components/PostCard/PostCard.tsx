import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import styled from 'styled-components/native';
import { HorizontalCard } from '../HorizontalCard';
import { Image } from '../Image';
import { Text } from '../Text';
import { Title } from '../Title';
import { Avatar } from '../Avatar';

export type PostCardVariant = 'default' | 'surface';

export interface PostCardProps {
    /** Title of the post/product */
    title: string;
    /** Product description */
    description?: string;
    /** Product price */
    price: string;
    /** Pricing unit (e.g. 'Un', 'Kg') */
    unit: string;
    /** Seller's name */
    sellerName: string;
    /** Seller's avatar URI */
    sellerAvatar?: string;
    /** Product image URI */
    productImage?: string;
    /** Styling variant */
    variant?: PostCardVariant;
    /** Callback for the more options icon */
    onMorePress?: () => void;
    /** ID for automated testing */
    testID?: string;
}

const Container = styled.View<{ $variant: PostCardVariant }>`
    width: 100%;
    max-width: 328px;
    padding: ${(props: any) => props.theme.spacing.padding.m}px;
    gap: 12px;
    background-color: ${(props: any) => 
        props.$variant === 'surface' ? props.theme.colors.surface.standard : 'transparent'};
    border-radius: ${(props: any) => 
        props.$variant === 'surface' ? props.theme.borders.radius.l : 0}px;
    ${(props: any) => props.$variant === 'surface' && `
        elevation: 2;
        shadow-color: #000;
        shadow-offset: 0px 2px;
        shadow-opacity: 0.1;
        shadow-radius: 4px;
    `}
`;

const ProfileHeader = styled(HorizontalCard)`
    width: 100%;
    padding-horizontal: 8px;
    height: 56px;
`;

const ImageContainer = styled.View`
    width: 100%;
    height: 124px;
    border-radius: ${(props: any) => props.theme.borders.radius.l}px;
    overflow: hidden;
    background-color: ${(props: any) => props.theme.colors.surface.grey};
`;

const InfoSection = styled.View`
    gap: 4px;
`;

const PriceUnitContainer = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 4px;
`;

export const PostCard: React.FC<PostCardProps> = ({
    title,
    description,
    price,
    unit,
    sellerName,
    sellerAvatar,
    productImage,
    variant = 'default',
    onMorePress,
    testID,
}) => {
    return (
        <Container $variant={variant} testID={testID}>
            <ProfileHeader
                leftIcon={
                    <Avatar 
                        source={sellerAvatar} 
                        label={sellerName} 
                        showLabel={true} 
                        orientation="Horizontal"
                    />
                }
                rightIcon={
                    <MaterialCommunityIcons 
                        name="dots-vertical" 
                        size={24} 
                        color="#1f1f1f" 
                        onPress={onMorePress} 
                    />
                }
                style={{ elevation: 2, shadowOpacity: 0.08, paddingHorizontal: 4 }}
            />

            <ImageContainer>
                {productImage ? (
                    <Image source={productImage} height={124} resizeMode="cover" />
                ) : (
                    <MaterialCommunityIcons 
                        name="image-outline" 
                        size={48} 
                        color="#7f7f7f" 
                        style={{ alignSelf: 'center', marginTop: 38 }} 
                    />
                )}
            </ImageContainer>

            <InfoSection>
                <Title variant="title/xs" color="primary">
                    {title}
                </Title>
                {!!description && (
                    <Text variant="body/m" color="dark">
                        {description}
                    </Text>
                )}
            </InfoSection>

            <PriceUnitContainer>
                <Text variant="body/m" style={{ fontWeight: '500' }}>
                    {price}
                </Text>
                <Text variant="body/m" style={{ color: '#1f1f1f', opacity: 0.6 }}>
                    / {unit}
                </Text>
            </PriceUnitContainer>
        </Container>
    );
};
