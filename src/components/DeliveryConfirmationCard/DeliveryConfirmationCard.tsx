import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import styled from 'styled-components/native';
import { Modal } from '../Modal';
import { OutlineButton } from '../OutlineButton';
import { QRCode } from '../QRCode';
import { Text } from '../Text';
import { Title } from '../Title';

export type DeliveryStatus = 'idle' | 'success' | 'error';

export interface DeliveryConfirmationCardProps {
    /** Type of user viewing the card */
    userType: 'customer' | 'marketer';
    /** Current status of the delivery confirmation */
    status?: DeliveryStatus;
    /** The 4-digit confirmation code */
    code: string;
    /** Callback for the action button (Confirm for customer, Scan for marketer) */
    onAction?: () => void;
    /** Callback when retrying or dismissing success/error states */
    onRetry?: () => void;
    /** ID for automated testing */
    testID?: string;
}

const Container = styled.View`
    width: 328px;
    background-color: ${(props: any) => props.theme.colors.surface.standard};
    border-radius: ${(props: any) => props.theme.borders.radius.l}px;
    padding: ${(props: any) => props.theme.spacing.padding.m}px;
    gap: ${(props: any) => props.theme.spacing.gap.s}px;
    overflow: hidden;
    align-self: center;
`;

const Content = styled.View`
    align-items: center;
    gap: ${(props: any) => props.theme.spacing.gap.s}px;
    width: 100%;
`;

const CodeText = styled(Title)`
    font-size: 32px;
    text-align: center;
`;

export const DeliveryConfirmationCard: React.FC<DeliveryConfirmationCardProps> = ({
    userType,
    status = 'idle',
    code,
    onAction,
    onRetry,
    testID,
}) => {
    const isCustomer = userType === 'customer';

    if (status === 'success') {
        return (
            <Modal
                variant="success"
                title="Entrega Confirmada!"
                description={isCustomer
                    ? "Esperamos que goste dos seus produtos! Não esqueça de avaliar o feirante."
                    : "Entrega do pedido confirmada com sucesso!"}
                confirmLabel="Ok"
                onConfirm={onRetry}
                style={{ width: 328, alignSelf: 'center' }}
                testID={testID}
            />
        );
    }

    if (status === 'error') {
        return (
            <Modal
                variant="error"
                title="Código Inválido"
                description={isCustomer
                    ? "O código informado não confere. Verifique com o feirante."
                    : "O código escaneado ou digitado está incorreto. Tente novamente."}
                confirmLabel="Tentar novamente"
                onConfirm={onRetry}
                style={{ width: 328, alignSelf: 'center', borderColor: '#e54d2e', borderWidth: 1 }}
                testID={testID}
            />
        );
    }

    return (
        <Container testID={testID}>
            {isCustomer ? (
                <Content>
                    <Title variant="title/xs" style={{ alignSelf: 'flex-start' }}>
                        Código de Recebimento
                    </Title>

                    <QRCode value={code} />

                    <Title variant="title/xs" style={{ alignSelf: 'flex-start', marginTop: 8 }}>
                        Código de Confirmação
                    </Title>

                    <CodeText variant="title/l">{code}</CodeText>

                    <Text variant="body/m" style={{ textAlign: 'center', marginTop: 4 }}>
                        Utilize esse código ou mostre o código QR para confirmar o recebimento
                    </Text>

                    <OutlineButton
                        label="Confirmar Recebimento"
                        onPress={onAction}
                        style={{ width: '100%', marginTop: 8 }}
                    />
                </Content>
            ) : (
                <Content>
                    <Title variant="title/xs" style={{ alignSelf: 'flex-start', color: '#1f1f1f', opacity: 0.6 }}>
                        Entrega
                    </Title>

                    <Title variant="title/xs" style={{ alignSelf: 'flex-start' }}>
                        Código de entrega
                    </Title>

                    <CodeText variant="title/l" style={{ width: '100%', paddingVertical: 12 }}>
                        {code}
                    </CodeText>

                    <Text variant="body/m" style={{ textAlign: 'center' }}>
                        Confirme o código acima ou escaneie o código QR do cliente
                    </Text>

                    <OutlineButton
                        label="Escanear Código QR"
                        onPress={onAction}
                        iconRight={<MaterialCommunityIcons name="camera-plus-outline" size={24} color="#2a613d" />}
                        style={{ width: '100%', marginTop: 8 }}
                    />
                </Content>
            )}
        </Container>
    );
};
