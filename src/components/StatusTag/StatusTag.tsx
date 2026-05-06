import React from 'react';
import styled from 'styled-components/native';

export type StatusTagVariant = 'accept' | 'pending' | 'canceled';

export interface StatusTagProps {
    /** The status variant of the tag */
    status?: StatusTagVariant;
    /** Optional custom label mapping */
    label?: string;
}

const Container = styled.View<{ $status: StatusTagVariant }>`
    border-width: 1px;
    border-style: solid;
    align-items: center;
    justify-content: center;
    padding: ${(props: any) => props.theme.spacing.padding.s || 8}px ${(props: any) => props.theme.spacing.padding.m || 16}px;
    /* D5.34: Figma chip usa Tailwind "rounded-lg" (8px) = radius.m no nosso theme.
       Antes usava radius.s (4px) — moldura visualmente menos rounded que Figma. */
    border-radius: ${(props: any) => props.theme.borders.radius.m || 8}px;
    align-self: flex-start;
    /* D5.8b: padronizar largura (Figma master usa min-width fixo independente do label).
       D5.21: revertido o fundo transparente — Figma usa light tint do status color
       como background. User triagem 2026-05-04 ("no figma é com fundo verde"). */
    min-width: 88px;

    ${({ $status, theme }: any) => {
        switch ($status) {
            case 'accept':
                return `
                    background-color: ${theme.colors.surface?.successExtraLight || '#eefae9'};
                    border-color: ${theme.colors.content.success || '#3eab2e'};
                `;
            case 'pending':
                return `
                    background-color: ${theme.colors.surface?.warningExtraLight || '#fdf2e0'};
                    border-color: ${theme.colors.content.warning || '#ef8600'};
                `;
            case 'canceled':
            default:
                return `
                    background-color: ${theme.colors.surface?.errorExtraLight || '#feecee'};
                    border-color: ${theme.colors.content.error || '#e5102e'};
                `;
        }
    }}
`;

const Label = styled.Text<{ $status: StatusTagVariant }>`
    font-family: ${(props: any) => props.theme.typography.familyByWeight.body.medium || 'Inter_500Medium'};
    font-size: ${(props: any) => props.theme.typography.sizes.sm || 12}px;
    font-weight: ${(props: any) => props.theme.typography.weights.medium || 'medium'};
    line-height: normal;

    ${({ $status, theme }: any) => {
        switch ($status) {
            case 'accept':
                return `color: ${theme.colors.content.success || '#3eab2e'};`;
            case 'pending':
                return `color: ${theme.colors.content.warning || '#ef8600'};`;
            case 'canceled':
            default:
                return `color: ${theme.colors.content.error || '#e5102e'};`;
        }
    }}
`;

const getLabel = (status: StatusTagVariant, customLabel?: string) => {
    if (customLabel) return customLabel;
    switch (status) {
        case 'accept': return 'Aceito';
        case 'pending': return 'Pendente';
        case 'canceled': return 'Cancelado';
        default: return 'Cancelado';
    }
};

export const StatusTag = ({ status = 'canceled', label }: StatusTagProps) => {
    return (
        <Container $status={status}>
            <Label $status={status}>{getLabel(status, label)}</Label>
        </Container>
    );
};
