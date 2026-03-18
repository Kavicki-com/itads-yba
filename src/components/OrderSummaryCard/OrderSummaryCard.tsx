import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Pressable } from 'react-native';
import styled, { useTheme } from 'styled-components/native';
import { HorizontalCard } from '../HorizontalCard';
import { Text } from '../Text';
import { Title } from '../Title';

export interface OrderSummaryCardProps {
    /** List of items in the order */
    items: string;
    /** Formatted total value of the order */
    totalValue: string;
    /** Optional payment method name (e.g. 'PIX') */
    paymentName?: string;
    /** Optional payment method description */
    paymentDescription?: string;
    /** Optional delivery method name (e.g. 'Entrega') */
    deliveryName?: string;
    /** Optional delivery method description (e.g. '45 a 60 minutos') */
    deliveryDescription?: string;
    /** Callback when user presses 'Alterar' on payment card */
    onEditPayment?: () => void;
    /** Callback when user presses 'Alterar' on delivery card */
    onEditDelivery?: () => void;
}

const Container = styled.View`
    background-color: ${(props: any) => props.theme.colors.surface.standard};
    padding: ${(props: any) => props.theme.spacing.padding.m}px;
    border-radius: ${(props: any) => props.theme.borders.radius.l}px;
    width: 100%;
    max-width: 328px;
    gap: ${(props: any) => props.theme.spacing.gap.sm}px;
`;

const Section = styled.View`
    gap: ${(props: any) => props.theme.spacing.gap.xs}px;
    width: 100%;
`;

const SectionTitle = styled(Title)`
    color: ${(props: any) => props.theme.colors.content.secondary};
`;

const ActionText = styled(Text)`
    color: ${(props: any) => props.theme.colors.content.primary};
    font-weight: bold;
`;

export const OrderSummaryCard: React.FC<OrderSummaryCardProps> = ({
    items,
    totalValue,
    paymentName,
    paymentDescription,
    deliveryName,
    deliveryDescription,
    onEditPayment,
    onEditDelivery,
}) => {
    const theme = useTheme();

    const renderAction = (onPress?: () => void) => (
        <Pressable onPress={onPress}>
            <ActionText variant="label/m">Alterar</ActionText>
        </Pressable>
    );

    return (
        <Container>
            <Section>
                <SectionTitle variant="title/s">Items do pedido:</SectionTitle>
                <Text variant="body/m" numberOfLines={2}>{items}</Text>
            </Section>

            <Section>
                <SectionTitle variant="title/s">Valor do pedido</SectionTitle>
                <Text variant="body/m">{totalValue}</Text>
            </Section>

            {!!paymentName && (
                <HorizontalCard
                    title={paymentName}
                    description={paymentDescription}
                    leftIcon={<MaterialCommunityIcons name="wallet-outline" size={20} color={theme.colors.content.dark} />}
                    rightIcon={renderAction(onEditPayment)}
                    style={{ borderSize: 1, borderColor: theme.colors.content.lightGrey }}
                />
            )}

            {!!deliveryName && (
                <HorizontalCard
                    title={deliveryName}
                    description={deliveryDescription}
                    leftIcon={<MaterialCommunityIcons name="moped" size={20} color={theme.colors.content.dark} />}
                    rightIcon={renderAction(onEditDelivery)}
                    style={{ borderSize: 1, borderColor: theme.colors.content.lightGrey }}
                />
            )}
        </Container>
    );
};
