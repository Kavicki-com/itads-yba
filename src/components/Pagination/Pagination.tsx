import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import styled, { useTheme } from 'styled-components/native';
import { Feather } from '@expo/vector-icons';

export interface PaginationProps {
    /** The current active page (1-indexed) */
    currentPage: number;
    /** Total number of pages */
    totalPages: number;
    /** Callback when a page or arrow is pressed */
    onPageChange: (page: number) => void;
}

const Container = styled.View`
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 10px;
`;

const ButtonBase = styled.TouchableOpacity<{ $active?: boolean; $isNav?: boolean }>`
    min-width: 44px;
    height: 44px;
    align-items: center;
    justify-content: center;
    border-radius: ${(props: any) => props.theme.borders?.radius?.l || 16}px;
    padding: 0 ${(props: any) => props.theme.spacing?.padding?.m || 16}px;
    
    ${({ $active, $isNav, theme }: any) => {
        // According to Figma, nav buttons (arrows) are always filled green if present
        // and active page buttons should also be filled for clarity
        if ($active || $isNav) {
            return `
                background-color: ${theme.colors?.surface?.accent || '#65d040'};
            `;
        }
        return `
            border-width: 2px;
            border-style: solid;
            border-color: ${theme.colors?.content?.primary || '#2a613d'};
            background-color: transparent;
        `;
    }}
`;

const ButtonText = styled.Text<{ $active?: boolean }>`
    font-family: ${(props: any) => props.theme.typography?.families?.title || 'Montserrat_700Bold'};
    font-size: 14px;
    font-weight: bold;
    color: ${(props: any) => props.theme.colors?.content?.primary || '#2a613d'};
`;

const EllipsisContainer = styled.View`
    padding: 0 ${(props: any) => props.theme.spacing?.padding?.sm || 12}px;
    justify-content: center;
    align-items: center;
`;

const EllipsisText = styled.Text`
    font-family: ${(props: any) => props.theme.typography?.families?.title || 'Montserrat_700Bold'};
    font-size: 14px;
    font-weight: bold;
    color: ${(props: any) => props.theme.colors?.content?.primary || '#2a613d'};
`;

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
    const theme = useTheme();

    // Logic to determine which numbers to show
    const getVisiblePages = () => {
        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        if (currentPage <= 3) {
            return [1, 2, 3, 4];
        }

        if (currentPage >= totalPages - 2) {
            return [totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        }

        return [currentPage - 1, currentPage, currentPage + 1];
    };

    const visiblePages = getVisiblePages();
    const showStartEllipsis = totalPages > 5 && currentPage > 3;
    const showEndEllipsis = totalPages > 5 && currentPage < totalPages - 2;

    return (
        <Container>
            {/* Previous Button */}
            {currentPage > 1 && (
                <ButtonBase $isNav onPress={() => onPageChange(currentPage - 1)}>
                    <Feather name="chevron-left" size={20} color={theme.colors?.content?.primary || '#2a613d'} />
                </ButtonBase>
            )}

            {/* First Page if far away */}
            {showStartEllipsis && (
                <ButtonBase $active={currentPage === 1} onPress={() => onPageChange(1)}>
                    <ButtonText $active={currentPage === 1}>1</ButtonText>
                </ButtonBase>
            )}

            {showStartEllipsis && (
                <EllipsisContainer>
                    <EllipsisText>...</EllipsisText>
                </EllipsisContainer>
            )}

            {/* Page Numbers */}
            {visiblePages.map((page) => (
                <ButtonBase 
                    key={page} 
                    $active={currentPage === page} 
                    onPress={() => onPageChange(page)}
                >
                    <ButtonText $active={currentPage === page}>{page}</ButtonText>
                </ButtonBase>
            ))}

            {/* Ellipsis and Last Page */}
            {showEndEllipsis && (
                <EllipsisContainer>
                    <EllipsisText>...</EllipsisText>
                </EllipsisContainer>
            )}

            {showEndEllipsis && (
                <ButtonBase $active={currentPage === totalPages} onPress={() => onPageChange(totalPages)}>
                    <ButtonText $active={currentPage === totalPages}>{totalPages}</ButtonText>
                </ButtonBase>
            )}

            {/* Next Button */}
            {currentPage < totalPages && (
                <ButtonBase $isNav onPress={() => onPageChange(currentPage + 1)}>
                    <Feather name="chevron-right" size={20} color={theme.colors?.content?.primary || '#2a613d'} />
                </ButtonBase>
            )}
        </Container>
    );
};
