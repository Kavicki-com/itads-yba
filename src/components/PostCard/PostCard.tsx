import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import type { StyleProp, TextStyle } from 'react-native';
import styled, { useTheme } from 'styled-components/native';
import { HorizontalCard } from '../HorizontalCard';
import { Image } from '../Image';
import { Text, type TextComponentVariant } from '../Text';
import { Title } from '../Title';
import { Avatar } from '../Avatar';
import { MenuKebabIcon } from '../Icons';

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
    /** Seller name typography override for fidelity experiments */
    sellerNameVariant?: TextComponentVariant;
    /** Seller name style override for fidelity experiments */
    sellerNameStyle?: StyleProp<TextStyle>;
    /** Seller avatar size override for fidelity experiments */
    sellerAvatarSize?: number;
    /** Seller avatar horizontal offset for fidelity experiments */
    sellerAvatarOffsetX?: number;
    /** Seller avatar vertical offset for fidelity experiments */
    sellerAvatarOffsetY?: number;
    /** Gap between seller avatar and name */
    sellerClusterGap?: number;
    /** Menu icon size override */
    sellerMenuIconSize?: number;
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
    max-width: ${(props: any) => props.$variant === 'surface' ? '328px' : '100%'};
    padding: ${(props: any) => props.$variant === 'surface'
        ? `${props.theme.spacing.padding.m}px`
        : `${props.theme.spacing.padding.m}px 0`};
    gap: ${(props: any) => props.$variant === 'surface' ? 12 : 13}px;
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

const FlatProfileHeader = styled.View`
    width: 100%;
    aspect-ratio: 8.2;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
`;

const SellerCluster = styled.View<{ $gap?: number }>`
    flex: 1;
    flex-direction: row;
    align-items: center;
    gap: ${(props: any) => props.$gap ?? 4}px;
`;

const SellerAvatarFrame = styled.View<{ $offsetX?: number; $offsetY?: number; $size?: number }>`
    width: ${(props: any) => props.$size ? `${props.$size}px` : '12.1951219512%'};
    min-width: ${(props: any) => props.$size ? `${props.$size}px` : '40px'};
    max-width: ${(props: any) => props.$size ? `${props.$size}px` : '44px'};
    height: ${(props: any) => props.$size ? `${props.$size}px` : 'auto'};
    margin-left: ${(props: any) => props.$offsetX ?? 0}px;
    margin-top: ${(props: any) => props.$offsetY ?? 0}px;
    aspect-ratio: 1;
    border-radius: 999px;
    overflow: hidden;
    background-color: ${(props: any) => props.theme.colors.surface.grey};
`;

const SellerAvatarImage = styled.Image`
    width: 100%;
    height: 100%;
`;

const SellerName = styled(Text)`
    flex: 1;
    color: ${(props: any) => props.theme.colors.content.dark};
`;

const MenuButton = styled.Pressable`
    min-width: 24px;
    min-height: 40px;
    align-items: center;
    justify-content: center;
    padding: 4px;
`;

const ImageContainer = styled.View<{ $variant: PostCardVariant }>`
    width: 100%;
    ${(props: any) => props.$variant === 'surface'
        ? 'height: 124px;'
        : 'aspect-ratio: 2.6451612903;'}
    border-radius: ${(props: any) => props.theme.borders.radius.l}px;
    overflow: hidden;
    background-color: ${(props: any) => props.theme.colors.surface.grey};
`;

const InfoSection = styled.View<{ $variant: PostCardVariant }>`
    gap: ${(props: any) => props.$variant === 'surface' ? 4 : 13}px;
`;

// Note: Title applies its color via useMemo on the `color` prop, not on
// styled-components style overrides. Using the prop directly guarantees the
// canonical content.primary green wins over Title's internal dark default.

const PriceUnitContainer = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 16px;
`;

export const PostCard: React.FC<PostCardProps> = ({
    title,
    description,
    price,
    unit,
    sellerName,
    sellerAvatar,
    sellerNameVariant = 'body/l-bold',
    sellerNameStyle,
    sellerAvatarSize = 42,
    sellerAvatarOffsetX = 2,
    sellerAvatarOffsetY = 1,
    sellerClusterGap = 5,
    sellerMenuIconSize,
    productImage,
    variant = 'default',
    onMorePress,
    testID,
}) => {
    const theme = useTheme() as any;
    const renderMenuButton = (size: number) => (
        <MenuButton
            accessibilityRole="button"
            disabled={!onMorePress}
            onPress={() => onMorePress?.()}
        >
            <MenuKebabIcon color="#1f1f1f" size={size} />
        </MenuButton>
    );

    return (
        <Container $variant={variant} testID={testID}>
            {variant === 'surface' ? (
                <ProfileHeader
                    leftIcon={
                        <Avatar
                            source={sellerAvatar}
                            label={sellerName}
                            showLabel={true}
                            orientation="Horizontal"
                        />
                    }
                    rightIcon={renderMenuButton(24)}
                    style={{ elevation: 2, shadowOpacity: 0.08, paddingHorizontal: 4 }}
                />
            ) : (
                <FlatProfileHeader>
                    <SellerCluster $gap={sellerClusterGap}>
                        <SellerAvatarFrame
                            $offsetX={sellerAvatarOffsetX}
                            $offsetY={sellerAvatarOffsetY}
                            $size={sellerAvatarSize}
                        >
                            {!!sellerAvatar && (
                                <SellerAvatarImage
                                    source={{ uri: sellerAvatar }}
                                    resizeMode="cover"
                                />
                            )}
                        </SellerAvatarFrame>
                        <SellerName variant={sellerNameVariant} style={sellerNameStyle}>
                            {sellerName}
                        </SellerName>
                    </SellerCluster>
                    {renderMenuButton(sellerMenuIconSize ?? 18)}
                </FlatProfileHeader>
            )}

            <ImageContainer $variant={variant}>
                {productImage ? (
                    <Image source={productImage} resizeMode="cover" />
                ) : (
                    <MaterialCommunityIcons 
                        name="image-outline" 
                        size={48} 
                        color="#7f7f7f" 
                        style={{ alignSelf: 'center', marginTop: 38 }} 
                    />
                )}
            </ImageContainer>

            <InfoSection $variant={variant}>
                <Title variant="title/s" color={theme.colors.content.primary}>
                    {title}
                </Title>
                {!!description && (
                    <Text variant="body/m" color="dark">
                        {description}
                    </Text>
                )}
            </InfoSection>

            <PriceUnitContainer>
                {/*
                 * D5.57: unit text agora compartilha peso/cor com o preço
                 * (sem opacity:0.6). Figma mostra unit no mesmo estilo do
                 * price — Text variant subtitle/s com cor padrão dark.
                 */}
                <Text variant="subtitle/s">
                    {price} /
                </Text>
                <Text variant="subtitle/s">
                    {unit}
                </Text>
            </PriceUnitContainer>
        </Container>
    );
};
