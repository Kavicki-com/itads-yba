import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components/native';
import { Checkbox } from '../Checkbox';
import { Text } from '../Text';

export type ProductCardState = 'default' | 'edit' | 'Add' | 'Added';

export interface ProductCardProps {
    /** Product name */
    name: string;
    /** Product value/quantity/unit (e.g. '0.5KG') */
    value: string;
    /** Product price (e.g. 'R$ 4,50') */
    price: string;
    /** Component state */
    state?: ProductCardState;
    /** Whether the checkbox is checked in edit mode */
    isSelected?: boolean;
    /** Callback for the add plus button */
    onAdd?: () => void;
    /** Callback for the edit button */
    onEdit?: () => void;
    /** Callback for the delete button */
    onDelete?: () => void;
    /** Callback for selection toggle in edit mode */
    onSelect?: (checked: boolean) => void;
    /** ID for automated testing */
    testID?: string;
}

const OuterContainer = styled.View<{ $isActionState: boolean }>`
    flex-direction: row;
    align-items: center;
    width: 100%;
    max-width: 328px;
    gap: ${(props: any) => props.theme.spacing.gap.xs || 4}px;
`;

const CardContainer = styled.View`
    flex: 1;
    background-color: ${(props: any) => props.theme.colors.surface.standard || '#fafafa'};
    border-radius: ${(props: any) => props.theme.borders.radius.m || 8}px;
    padding-vertical: ${(props: any) => props.theme.spacing.padding.sm || 12}px;
    padding-horizontal: ${(props: any) => props.theme.spacing.padding.m || 16}px;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    elevation: 2;
    shadow-color: #000;
    shadow-offset: 0px 4px;
    shadow-opacity: 0.08;
    shadow-radius: 8px;
`;

const InfoSection = styled.View`
    flex: 1;
    gap: 4px;
`;

const NameText = styled(Text)`
    font-weight: bold;
    color: #1f1f1f;
`;

const DetailText = styled(Text)`
    font-weight: 500;
    font-size: 12px;
    color: ${(props: any) => props.theme.colors.content.dark};
`;

const RightSlot = styled.View`
    flex-direction: row;
    align-items: center;
    gap: 4px;
`;

const PriceText = styled(Text)`
    font-weight: bold;
    color: ${(props: any) => props.theme.colors.content.dark};
`;

const IconButton = styled.Pressable`
    padding: 8px;
    border-radius: 16px;
    align-items: center;
    justify-content: center;
`;

export const ProductCard: React.FC<ProductCardProps> = ({
    name,
    value,
    price,
    state = 'default',
    isSelected = false,
    onAdd,
    onEdit,
    onDelete,
    onSelect,
    testID,
}) => {
    const isAdd = state === 'Add';
    const isAdded = state === 'Added';
    const isEdit = state === 'edit';

    const renderPriceContent = () => {
        if (isEdit) {
            return (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Checkbox checked={isSelected} onChange={onSelect} />
                    <PriceText variant="body/m">{price}</PriceText>
                </View>
            );
        }
        return <PriceText variant="body/m">{price}</PriceText>;
    };

    return (
        <OuterContainer $isActionState={isAdd || isAdded} testID={testID}>
            <CardContainer>
                <InfoSection>
                    <NameText variant="body/m">{name}</NameText>
                    <DetailText variant="label/s">{value}</DetailText>
                </InfoSection>
                <RightSlot>
                    {renderPriceContent()}
                </RightSlot>
            </CardContainer>

            {isAdd && (
                <IconButton onPress={onAdd}>
                    <MaterialCommunityIcons name="plus" size={24} color="#2a613d" />
                </IconButton>
            )}

            {isAdded && (
                <View style={{ flexDirection: 'row' }}>
                    <IconButton onPress={onEdit}>
                        <MaterialCommunityIcons name="border-color" size={20} color="#2a613d" />
                    </IconButton>
                    <IconButton onPress={onDelete}>
                        <MaterialCommunityIcons name="delete-outline" size={20} color="#2a613d" />
                    </IconButton>
                </View>
            )}
        </OuterContainer>
    );
};
