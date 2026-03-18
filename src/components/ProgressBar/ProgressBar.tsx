import React from 'react';
import { View } from 'react-native';
import styled from 'styled-components/native';

export interface ProgressBarProps {
    /** Progress value from 0 to 100 */
    progress?: number;
    /** Optional custom width */
    width?: number | string;
}

const Background = styled.View<{ $width: number | string }>`
    height: 6px;
    width: ${({ $width }: any) => (typeof $width === 'number' ? `${$width}px` : $width)};
    background-color: ${(props: any) => props.theme.colors.surface.secondaryLight || '#fbdeb1'};
    border-radius: ${(props: any) => props.theme.borders.radius.pill || 999}px;
    overflow: hidden;
`;

const Progress = styled.View<{ $percent: number }>`
    height: 100%;
    width: ${({ $percent }: any) => `${Math.min(Math.max($percent, 0), 100)}%`};
    background-color: ${(props: any) => props.theme.colors.content.primary || '#2a613d'};
    border-radius: ${(props: any) => props.theme.borders.radius.pill || 999}px;
`;

export const ProgressBar = ({ progress = 0, width = '100%' }: ProgressBarProps) => {
    return (
        <Background $width={width}>
            <Progress $percent={progress} />
        </Background>
    );
};
