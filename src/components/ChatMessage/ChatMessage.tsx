import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import styled from 'styled-components/native';
import { Avatar } from '../Avatar';
import { Text } from '../Text';

export interface ChatMessageProps {
    /** Message content */
    message: string;
    /** Position of the message bubble */
    position?: 'left' | 'right';
    /** Optional avatar URI */
    avatarSource?: string;
    /** ID for automated testing */
    testID?: string;
}

const Container = styled.View<{ $isLeft: boolean }>`
    flex-direction: row;
    align-items: flex-end;
    gap: ${(props: any) => props.theme.spacing.gap.sm}px;
    width: 100%;
    max-width: 328px;
    align-self: ${(props: any) => (props.$isLeft ? 'flex-start' : 'flex-end')};
`;

const BubbleContainer = styled.View<{ $isLeft: boolean }>`
    flex: 1;
    background-color: ${(props: any) => props.theme.colors.surface.standard};
    border-width: 1px;
    border-color: ${(props: any) => 
        props.$isLeft ? props.theme.colors.content['secondary-light'] : props.theme.colors.content['primary-light']};
    border-radius: 16px;
    padding-vertical: 12px;
    padding-left: ${(props: any) => (props.$isLeft ? 8 : 16)}px;
    padding-right: ${(props: any) => (props.$isLeft ? 16 : 8)}px;
    flex-direction: row;
    align-items: flex-start;
    gap: 8px;
    
    /* elevation-md shadow representation */
    elevation: 4;
    shadow-color: #1d1d1d;
    shadow-offset: 0px 4px;
    shadow-opacity: 0.12;
    shadow-radius: 12px;
`;

const MessageText = styled(Text)`
    flex: 1;
    color: ${(props: any) => props.theme.colors.content.dark};
`;

export const ChatMessage: React.FC<ChatMessageProps> = ({
    message,
    position = 'left', // Default to left as it's more common for first messages
    avatarSource,
    testID,
}) => {
    const isLeft = position === 'left';

    return (
        <Container $isLeft={isLeft} testID={testID}>
            {/* Avatar on the left for left messages, or on the left for right messages if we swap logic? */}
            {/* User said: "A foto do chat da esquerda precisa estar à esquerda também" */}
            {/* So if isLeft is true, Avatar comes first. */}
            {isLeft && (
                <Avatar 
                    source={avatarSource} 
                    size="Default" 
                    showLabel={false} 
                />
            )}
            
            <BubbleContainer $isLeft={isLeft}>
                {!isLeft && (
                    <MaterialCommunityIcons 
                        name="dots-vertical" 
                        size={16} 
                        color="#1f1f1f" 
                    />
                )}
                
                <MessageText variant="body/m">
                    {message}
                </MessageText>
                
                {isLeft && (
                    <MaterialCommunityIcons 
                        name="dots-vertical" 
                        size={16} 
                        color="#1f1f1f" 
                    />
                )}
            </BubbleContainer>
            
            {!isLeft && (
                <Avatar 
                    source={avatarSource} 
                    size="Default" 
                    showLabel={false} 
                />
            )}
        </Container>
    );
};
