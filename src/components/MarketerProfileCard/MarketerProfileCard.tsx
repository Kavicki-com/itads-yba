import React from 'react';
import styled from 'styled-components/native';
import { Avatar } from '../Avatar';
import { Rating } from '../Rating';
import { Text } from '../Text';

export interface MarketerProfileCardProps {
    /** Marketer name */
    name: string;
    /** Membership date label (e.g. 'Desde 2024') */
    sinceLabel: string;
    /** Rating score ('00' to '05') */
    rate?: '00' | '01' | '02' | '03' | '04' | '05';
    /** Optional avatar URI */
    avatarSource?: string;
    /** ID for automated testing */
    testID?: string;
}

const Container = styled.View`
    width: 100%;
    max-width: 328px;
    padding: ${(props: any) => props.theme.spacing.padding.s}px;
    gap: ${(props: any) => props.theme.spacing.gap.s}px;
    align-items: center;
    justify-content: center;
`;

const NameText = styled(Text)`
    color: ${(props: any) => props.theme.colors.content.primary};
    text-align: center;
`;

const SinceText = styled(Text)`
    color: ${(props: any) => props.theme.colors.content.dark};
    text-align: center;
`;

export const MarketerProfileCard: React.FC<MarketerProfileCardProps> = ({
    name,
    sinceLabel,
    rate = '00',
    avatarSource,
    testID,
}) => {
    return (
        <Container testID={testID}>
            <Avatar 
                source={avatarSource} 
                size="Large" 
                orientation="Vertical" 
            />
            
            <NameText variant="title/s">
                {name}
            </NameText>
            
            <SinceText variant="label/s">
                {sinceLabel}
            </SinceText>
            
            <Rating rate={rate} />
        </Container>
    );
};
