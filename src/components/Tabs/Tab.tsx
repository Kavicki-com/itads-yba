import React, { useState } from 'react';
import { Platform, Pressable } from 'react-native';
import styled, { useTheme } from 'styled-components/native';

export interface TabProps {
    /** Text label of the tab */
    label: string;
    /** Current state of the tab */
    state?: 'default' | 'active' | 'disable';
    /** Callback when pressed */
    onPress?: () => void;
}

const TabContainer = styled.View<{
    $state: 'default' | 'active' | 'disable';
}>`
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 0 ${(props: any) => props.theme.spacing.padding.s}px;
    height: ${(props: any) => (props.$state === 'active' ? 26 : 24)}px;
    
    border-bottom-width: ${(props: any) => (props.$state === 'active' ? props.theme.borders.size.m : props.theme.borders.size.s)}px;
    
    border-bottom-color: ${(props: any) => {
        if (props.$state === 'disable') return props.theme.colors.content.disable;
        if (props.$state === 'active') return props.theme.colors.content.secondary; // #e97700
        return 'transparent'; // Normally inactive tabs might not have a border, or have a subtle one. 
        // Based on Figma, if it's strictly disable/active, but we need a default hoverable state.
    }};
    
    /* Extra default state border fallback if we want to match a full row track */
    ${(props: any) => props.$state === 'default' && `
        border-bottom-color: transparent; 
    `}
`;

const TabText = styled.Text<{
    $state: 'default' | 'active' | 'disable';
}>`
    font-family: ${(props: any) =>
        props.$state === 'active'
            ? props.theme.typography.familyByWeight.body.medium
            : props.theme.typography.familyByWeight.body.regular};
    font-size: ${(props: any) => props.theme.typography.sizes.m}px;
    font-weight: ${(props: any) =>
        props.$state === 'active'
            ? props.theme.typography.weights.medium // Often active tabs might be bold/medium, adhering to standard though figma said regular. We'll stick to regular as per figma or medium if preference.
            : props.theme.typography.weights.regular};
            
    color: ${(props: any) => {
        if (props.$state === 'disable') return props.theme.colors.content.disable;
        return props.theme.colors.content.dark;
    }};
`;

const Overlay = styled.View<{ $visible: boolean }>`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.05); /* Slight hover effect */
    opacity: ${(props: any) => (props.$visible ? 1 : 0)};
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
`;

export const Tab = ({
    label,
    state = 'default',
    onPress,
}: TabProps) => {
    const isDisable = state === 'disable';
    const [isHovered, setIsHovered] = useState(false);

    return (
        <Pressable
            disabled={isDisable}
            onPress={onPress}
            {...((Platform.OS === 'web' && !isDisable ? {
                onHoverIn: () => setIsHovered(true),
                onHoverOut: () => setIsHovered(false),
            } : {}) as any)}
            style={{ alignSelf: 'flex-start' }}
        >
            {({ pressed }) => (
                <TabContainer $state={state}>
                    {!isDisable && <Overlay $visible={pressed || isHovered} />}
                    <TabText $state={state}>{label}</TabText>
                </TabContainer>
            )}
        </Pressable>
    );
};
