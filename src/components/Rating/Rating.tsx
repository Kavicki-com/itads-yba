import React from 'react';
import { Pressable } from 'react-native';
import styled from 'styled-components/native';
import { RatingStar } from '../RatingStar';

export interface RatingProps {
    /** The rating score */
    rate?: '00' | '01' | '02' | '03' | '04' | '05';
    /** Size inherited by the stars */
    size?: 'Default' | 'small';
    /** Callback when a star is clicked */
    onRateChange?: (rate: '00' | '01' | '02' | '03' | '04' | '05') => void;
}

const Container = styled.View<{ $size: 'Default' | 'small' }>`
    flex-direction: row;
    align-items: center;
    gap: ${(props: any) => (props.$size === 'small' ? 2 : 4)}px;
`;

export const Rating = ({
    rate = '00',
    size = 'Default',
    onRateChange,
}: RatingProps) => {
    // Convert string rate to number for easier looping logic
    const score = parseInt(rate, 10);

    const handlePress = (value: number) => {
        if (onRateChange) {
            const newRate = `0${value}` as '01' | '02' | '03' | '04' | '05';
            onRateChange(newRate);
        }
    };

    return (
        <Container $size={size}>
            {[1, 2, 3, 4, 5].map((item) => (
                <Pressable
                    key={item}
                    onPress={() => handlePress(item)}
                    style={({ pressed }) => ({
                        opacity: pressed ? 0.7 : 1,
                    })}
                >
                    <RatingStar 
                        state={item <= score ? 'full' : 'empty'} 
                        size={size} 
                    />
                </Pressable>
            ))}
        </Container>
    );
};
