import React from 'react';
import styled from 'styled-components/native';
import { Title } from '../Title';
import { Text } from '../Text';
import { StatusTag, StatusTagVariant } from '../StatusTag';
import { ContainedButton } from '../ContainedButton';
import { OutlineButton } from '../OutlineButton';
import { GhostButton } from '../GhostButton';

export type OrderStatus = 'pending' | 'accepted' | 'canceled';

export interface OrderCardProps {
    /** Unique order identifier */
    orderId: string;
    /** Name of the customer */
    customerName: string;
    /** Delivery or pickup address */
    customerAddress: string;
    /** Description of order items */
    orderDetails: string;
    /** Total price of the order */
    orderPrice: string;
    /** Current status of the order */
    status?: OrderStatus;
    /** Override label for the status chip (defaults to StatusTag's per-variant default).
     *  Use for non-default labels like "Recebido" / "Em rota" etc. */
    statusLabel?: string;
    /** Callback when accepting a pending order */
    onAccept?: () => void;
    /** Callback when rejecting a pending order */
    onReject?: () => void;
    /** Callback to view order details */
    onViewDetails?: () => void;
    /** Maximum width of the card. Defaults to `328px` (Figma spec).
     * Pass `'100%'` to fill the parent container instead. */
    maxWidth?: string | number;
    /** ID for automated testing */
    testID?: string;
}

const Container = styled.View<{ $maxWidth: string }>`
    background-color: ${(props: any) => props.theme.colors.surface.standard};
    border-radius: ${(props: any) => props.theme.borders.radius.l}px;
    padding: ${(props: any) => props.theme.spacing.padding.m}px;
    gap: ${(props: any) => props.theme.spacing.gap.m}px;
    width: 100%;
    max-width: ${(props: any) => props.$maxWidth};
    elevation: 2;
    shadow-color: #000;
    shadow-offset: 0px 2px;
    shadow-opacity: 0.1;
    shadow-radius: 4px;
`;

const Header = styled.View`
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
`;

const InfoGroup = styled.View`
    gap: 4px;
    flex: 1;
    margin-right: 8px;
`;

const Section = styled.View`
    gap: 4px;
`;

const Label = styled(Text)`
    color: #e97700;
    font-weight: bold;
    font-size: 12px;
`;

const Value = styled(Text)`
    font-size: 12px;
    font-weight: 500;
    color: ${(props: any) => props.theme.colors.content.dark};
`;

const ButtonGroup = styled.View`
    flex-direction: row;
    gap: ${(props: any) => props.theme.spacing.gap.s}px;
    margin-top: 4px;
`;

const ButtonWrapper = styled.View`
    flex: 1;
`;

export const OrderCard: React.FC<OrderCardProps> = ({
    orderId,
    customerName,
    customerAddress,
    orderDetails,
    orderPrice,
    status = 'pending',
    statusLabel,
    onAccept,
    onReject,
    onViewDetails,
    maxWidth = '328px',
    testID,
}) => {
    // Map internal OrderStatus to StatusTagVariant
    const statusMap: Record<OrderStatus, StatusTagVariant> = {
        pending: 'pending',
        accepted: 'accept',
        canceled: 'canceled',
    };

    const resolvedMaxWidth = typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth;

    return (
        <Container $maxWidth={resolvedMaxWidth} testID={testID}>
            <Header>
                <InfoGroup>
                    <Label>{orderId}</Label>
                    <Value>{customerName}</Value>
                </InfoGroup>
                <StatusTag label={statusLabel} status={statusMap[status]} />
            </Header>

            <Section>
                <Label>Endereço</Label>
                <Value>{customerAddress}</Value>
            </Section>

            <Section>
                <Label>Items do pedido:</Label>
                <Value numberOfLines={4}>{orderDetails}</Value>
            </Section>

            <Section>
                <Label>Valor do Pedido</Label>
                <Value>{orderPrice}</Value>
            </Section>

            {status === 'pending' ? (
                <ButtonGroup>
                    <ButtonWrapper>
                        <OutlineButton label="Recusar" onPress={onReject} />
                    </ButtonWrapper>
                    <ButtonWrapper>
                        <ContainedButton label="Aceitar" onPress={onAccept} />
                    </ButtonWrapper>
                </ButtonGroup>
            ) : (
                <GhostButton
                    label="Ver Detalhes"
                    onPress={onViewDetails}
                    style={{ alignSelf: 'center' }}
                />
            )}
        </Container>
    );
};
