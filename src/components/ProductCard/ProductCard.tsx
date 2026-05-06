import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components/native';
import { Checkbox } from '../Checkbox';
import { CloseBoxIcon, EditPencilIcon, PlusIcon } from '../Icons';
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
    /* D5.74 — max-width 328 → 360 per user request. Empurra delete icon
       pra x=360 (era 328) e dá +32px ao card (vira 272 wide). */
    max-width: 360px;
    /* D5.74 — gap xs (4) per Figma exact (gap/xs=4). */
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
    /* D5.61: Figma usa cor primary (verde escuro) para o nome do produto,
       não dark/preto. */
    font-weight: bold;
    color: ${(props: any) => props.theme.colors.content.primary || '#2a613d'};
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
    /* D5.69: Figma (CartScreen ProductCard, node 434:4348) é Inter Regular 14
       (body/m), não bold. Removido o override de font-weight pra que o
       variant="body/m" do <Text> aplique Regular conforme spec. */
    color: ${(props: any) => props.theme.colors.content.dark};
`;

// D5.74 — fixed 40×40 (igual Figma). Antes usava padding 8 + tamanho variável
// do ícone (size=20 edit + size=24 delete) — botões saíam 36×36 vs 40×40,
// criando assimetria. Fixed size garante ambos botões iguais com glyphs
// centralizados, independentemente do size do icon.
const IconButton = styled.Pressable`
    width: 40px;
    height: 40px;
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
                    <PlusIcon color="#2a613d" size={24} />
                </IconButton>
            )}

            {isAdded && (
                <View style={{ flexDirection: 'row' }}>
                    {/*
                     * D5.67: ícones agora vêm do conjunto canonical de SVGs
                     * exportado direto do Figma (PlusIcon/EditPencilIcon/
                     * CloseBoxIcon) em vez de MaterialCommunityIcons.
                     * Mantém edit = lápis verde (primary), delete = box X
                     * vermelho (#e5102e content.error) — match Figma.
                     */}
                    <IconButton onPress={onEdit}>
                        {/* D5.74 — Path Figma exato (node 1128-790, viewBox 0 0 19 20).
                           size 20 (não 24) porque o path do edit preenche 95% do viewBox
                           enquanto o trash preenche ~70% — para ficarem visualmente do
                           mesmo tamanho, edit é renderizado em 20×20. */}
                        <EditPencilIcon color="#2a613d" size={20} />
                    </IconButton>
                    <IconButton onPress={onDelete}>
                        <CloseBoxIcon color="#e5102e" size={24} />
                    </IconButton>
                </View>
            )}
        </OuterContainer>
    );
};
