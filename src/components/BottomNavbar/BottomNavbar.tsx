import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import styled from 'styled-components/native';

export type BottomTabType = 'home' | 'nutrition' | 'receipt' | 'business' | 'settings';

export interface BottomNavbarProps {
    /** Currently selected tab */
    activeTab?: BottomTabType;
    /** Callback when a tab is selected */
    onTabPress?: (tab: BottomTabType) => void;
    /** ID for automated testing */
    testID?: string;
}

const OuterContainer = styled.View`
    width: 100%;
    max-width: 360px;
    height: 72px; /* Set to the max height to avoid clipping the active tab */
    flex-direction: row;
    align-items: flex-end;
    background-color: transparent;
`;

const TabItem = styled.Pressable<{ $isActive: boolean }>`
    flex: 1;
    height: ${(props: any) => (props.$isActive ? 72 : 64)}px;
    background-color: ${(props: any) => 
        props.$isActive ? props.theme.colors.surface.accent : props.theme.colors.surface.primary};
    align-items: center;
    justify-content: center;
    border-top-left-radius: ${(props: any) => (props.$isActive ? 16 : 0)}px;
    border-top-right-radius: ${(props: any) => (props.$isActive ? 16 : 0)}px;
`;

export const BottomNavbar: React.FC<BottomNavbarProps> = ({
    activeTab = 'home',
    onTabPress,
    testID,
}) => {
    // Icons chosen to match the image provided by the user as faithfully as possible
    const tabs: { type: BottomTabType; icon: keyof typeof MaterialCommunityIcons.glyphMap }[] = [
        { type: 'home', icon: 'home-outline' },
        { type: 'nutrition', icon: 'fruit-cherries' }, // Closest to the "tomato/fruit" icon
        { type: 'receipt', icon: 'receipt-outline' },
        { type: 'business', icon: 'storefront-outline' },
        { type: 'settings', icon: 'cog-outline' },
    ];

    return (
        <OuterContainer testID={testID}>
            {tabs.map((tab) => {
                const isActive = activeTab === tab.type;
                return (
                    <TabItem
                        key={tab.type}
                        $isActive={isActive}
                        onPress={() => onTabPress?.(tab.type)}
                    >
                        <MaterialCommunityIcons 
                            name={tab.icon} 
                            size={28} // Slightly larger to match the image presence
                            color="#FFFFFF" 
                        />
                    </TabItem>
                );
            })}
        </OuterContainer>
    );
};
