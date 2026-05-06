import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import styled from 'styled-components/native';
import { Title } from '../Title';
import { Text } from '../Text';
import { QRCode } from '../QRCode';
import { CreditCard } from '../CreditCard';
import { ContainedButton } from '../ContainedButton';
import { OutlineButton } from '../OutlineButton';
import { TextInput } from '../TextInput';
import { Modal } from '../Modal';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export type PaymentStatus = 'idle' | 'processing' | 'approved' | 'error';
export type PaymentType = 'pix' | 'credit-card';

export interface PaymentCardProps {
    /** Type of payment method */
    payType: PaymentType;
    /** Current status of the payment flow */
    status?: PaymentStatus;
    /** Pix specific data */
    pixData?: {
        code: string;
    };
    /** Credit card specific data */
    cardData?: {
        cardNumber: string;
        expiry: string;
        cvv: string;
    };
    /** Callback for actions */
    onAction?: (type: 'copy' | 'submit' | 'chat' | 'retry') => void;
    /** Error message to display in error state */
    errorMessage?: string;
    /** Success message to display in approved state */
    successMessage?: string;
}

const Container = styled.View`
    width: 100%;
    max-width: 330px;
    align-self: center;
`;

const Content = styled.View`
    gap: ${(props: any) => props.theme.spacing.gap.m}px;
    align-items: center;
`;

const Column = styled.View`
    width: 100%;
    gap: ${(props: any) => props.theme.spacing.gap.m}px;
`;

const Row = styled.View`
    flex-direction: row;
    gap: ${(props: any) => props.theme.spacing.gap.xs}px;
    width: 100%;
`;

const InputWrapper = styled.View`
    flex: 1;
`;

const LoadingContainer = styled.View`
    height: 300px;
    justify-content: center;
    align-items: center;
    background-color: ${(props: any) => props.theme.colors.surface.standard};
    border-radius: ${(props: any) => props.theme.borders.radius.l}px;
`;

export const PaymentCard: React.FC<PaymentCardProps> = ({
    payType,
    status = 'idle',
    pixData,
    cardData,
    onAction,
    errorMessage = 'Ocorreu um erro ao processar seu pagamento. Tente novamente.',
    successMessage = 'Seu pagamento foi confirmado. O feirante já está preparando seu pedido!',
}) => {
    const [flipped, setFlipped] = React.useState(false);

    if (status === 'processing') {
        return (
            <Container>
                <LoadingContainer>
                    <ActivityIndicator size="large" color="#2a613d" />
                    <Text variant="body/m" style={{ marginTop: 16 }}>Processando pagamento...</Text>
                </LoadingContainer>
            </Container>
        );
    }

    if (status === 'approved') {
        return (
            <Container>
                <Modal
                    variant="success"
                    title="Pagamento Confirmado!"
                    description={successMessage}
                    confirmLabel="Ok"
                    onConfirm={() => onAction?.('chat')}
                    style={{ width: '100%' }}
                />
            </Container>
        );
    }

    if (status === 'error') {
        return (
            <Container>
                <Modal
                    variant="error"
                    title="Pagamento Recusado"
                    description={errorMessage}
                    confirmLabel="Tentar Novamente"
                    cancelLabel="Cancelar"
                    onConfirm={() => onAction?.('retry')}
                    onCancel={() => onAction?.('chat')}
                    style={{ width: '100%' }}
                />
            </Container>
        );
    }

    // IDLE States
    return (
        <Container>
            <Content>
                <Title variant="title/xs">Realize o pagamento para concluir seu pedido</Title>

                {payType === 'pix' ? (
                    <Column>
                        <View style={{ alignSelf: 'center' }}>
                            <QRCode value={pixData?.code || ''} />
                        </View>
                        <Text variant="body/s" style={{ textAlign: 'center' }}>
                            {pixData?.code}
                        </Text>
                        <ContainedButton
                            label="Copiar código PIX"
                            onPress={() => onAction?.('copy')}
                            iconRight={<MaterialCommunityIcons name="content-copy" size={20} color="#fafafa" />}
                        />
                    </Column>
                ) : (
                    <Column>
                        <CreditCard
                            cardNumber={cardData?.cardNumber || '0000 0000 0000 0000'}
                            expiry={cardData?.expiry || 'MM/AA'}
                            cvv={cardData?.cvv || '***'}
                            isFlipped={flipped}
                        />
                        <TextInput
                            label="Número do Cartão"
                            value={cardData?.cardNumber}
                            placeholder="0000 0000 0000 0000"
                            onFocus={() => setFlipped(false)}
                        />
                        <Row>
                            <InputWrapper>
                                <TextInput
                                    label="Validade"
                                    value={cardData?.expiry}
                                    placeholder="MM/AA"
                                    onFocus={() => setFlipped(true)}
                                />
                            </InputWrapper>
                            <InputWrapper>
                                <TextInput
                                    label="CVV"
                                    value={cardData?.cvv}
                                    placeholder="***"
                                    onFocus={() => setFlipped(true)}
                                />
                            </InputWrapper>
                        </Row>
                        <ContainedButton
                            label="Concluir Pagamento"
                            onPress={() => onAction?.('submit')}
                        />
                    </Column>
                )}

                <OutlineButton
                    label="Conversar com o Feirante"
                    onPress={() => onAction?.('chat')}
                    iconRight={<MaterialCommunityIcons name="chat-outline" size={20} color="#2a613d" />}
                />
            </Content>
        </Container>
    );
};
