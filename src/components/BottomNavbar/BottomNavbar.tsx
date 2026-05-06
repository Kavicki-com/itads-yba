import type { ReactNode } from 'react';
import React from 'react';
import styled from 'styled-components/native';
import { HomeIcon, ReceiptIcon, SearchIcon, SettingsIcon } from '../Icons';

export type BottomTabType = 'home' | 'nutrition' | 'receipt' | 'business' | 'settings';
export type BottomNavbarVariant = 'default' | 'buyer' | 'marketer';

export interface BottomNavbarItem {
    value: string;
    label?: string;
    icon?: ReactNode;
    activeIcon?: ReactNode;
    accessibilityLabel?: string;
    testID?: string;
    disabled?: boolean;
}

export interface BottomNavbarProps {
    /** Items rendered from left to right. Falls back to the legacy 5-tab set. */
    items?: BottomNavbarItem[];
    /** Active item value for the items-driven API. */
    value?: string;
    /** Callback when an items-driven tab is selected. */
    onChange?: (value: string) => void;
    /** Whether to render labels below icons. */
    showLabels?: boolean;
    /** Multiplier for normalized Figma captures (default keeps legacy 360px sizing). */
    layoutScale?: number;
    /** Visual variant for app personas. */
    variant?: BottomNavbarVariant;
    /** Legacy selected tab */
    activeTab?: BottomTabType;
    /** Legacy callback when a tab is selected */
    onTabPress?: (tab: BottomTabType) => void;
    /** ID for automated testing */
    testID?: string;
}

function scaleToken(value: number, scale: number) {
    return value * scale;
}

const OuterContainer = styled.View<{ $layoutScale: number }>`
    width: 100%;
    height: ${(props: any) => scaleToken(72, props.$layoutScale)}px;
    flex-direction: row;
    align-items: flex-end;
    background-color: transparent;
`;

const TabItem = styled.Pressable<{ $isActive: boolean; $layoutScale: number }>`
    flex: 1;
    height: ${(props: any) =>
        props.$isActive ? scaleToken(72, props.$layoutScale) : scaleToken(64, props.$layoutScale)}px;
    background-color: ${(props: any) =>
        props.$isActive ? props.theme.colors.surface.accent : props.theme.colors.surface.primary};
    align-items: center;
    justify-content: center;
    border-top-left-radius: ${(props: any) =>
        props.$isActive ? scaleToken(props.theme.borders.radius.m, props.$layoutScale) : 0}px;
    border-top-right-radius: ${(props: any) =>
        props.$isActive ? scaleToken(props.theme.borders.radius.m, props.$layoutScale) : 0}px;
    gap: ${(props: any) => scaleToken(props.theme.spacing.gap.xs, props.$layoutScale)}px;
`;

const TabLabel = styled.Text<{ $layoutScale: number }>`
    color: ${(props: any) => props.theme.colors.content.light};
    font-family: ${(props: any) => props.theme.typography.familyByWeight.body.regular};
    font-size: ${(props: any) => scaleToken(props.theme.typography.sizes.caption, props.$layoutScale)}px;
`;

const LEGACY_ITEMS: BottomNavbarItem[] = [
    { value: 'home', label: 'Inicio', icon: <HomeIcon /> },
    { value: 'nutrition', label: 'Buscar', icon: <SearchIcon /> },
    { value: 'receipt', label: 'Pedidos', icon: <ReceiptIcon /> },
    { value: 'business', label: 'Feiras', icon: <SearchIcon /> },
    { value: 'settings', label: 'Conta', icon: <SettingsIcon /> },
];

export const BottomNavbar: React.FC<BottomNavbarProps> = ({
    activeTab = 'home',
    items,
    layoutScale = 1,
    onChange,
    onTabPress,
    showLabels = true,
    testID,
    value,
}) => {
    const resolvedItems = items?.length ? items : LEGACY_ITEMS;
    const activeValue = value ?? activeTab;

    return (
        <OuterContainer $layoutScale={layoutScale} testID={testID}>
            {resolvedItems.map((item) => {
                const isActive = activeValue === item.value;
                return (
                    <TabItem
                        accessibilityLabel={item.accessibilityLabel ?? item.label}
                        accessibilityRole="button"
                        accessibilityState={{ disabled: item.disabled, selected: isActive }}
                        disabled={item.disabled}
                        key={item.value}
                        $isActive={isActive}
                        $layoutScale={layoutScale}
                        onPress={() => {
                            onChange?.(item.value);
                            onTabPress?.(item.value as BottomTabType);
                        }}
                        testID={item.testID}
                    >
                        {isActive && item.activeIcon ? item.activeIcon : item.icon}
                        {showLabels && item.label ? <TabLabel $layoutScale={layoutScale}>{item.label}</TabLabel> : null}
                    </TabItem>
                );
            })}
        </OuterContainer>
    );
};
