import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { View } from 'react-native';
import { ImageUploader } from './ImageUploader';

const meta = {
    title: 'Components/ImageUploader',
    component: ImageUploader,
    argTypes: {
        state: {
            options: ['idle', 'uploading', 'uploaded'],
            control: { type: 'select' },
        },
    },
} satisfies Meta<typeof ImageUploader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Idle: Story = {
    args: {
        state: 'idle',
        progress: 0,
    },
};

export const Uploading: Story = {
    args: {
        state: 'uploading',
        progress: 100,
    },
};

export const Uploaded: Story = {
    args: {
        state: 'uploaded',
        uploadedImages: [
            'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=150',
            'https://images.unsplash.com/photo-1590779033100-9f60705a2f3b?auto=format&fit=crop&q=80&w=150',
        ],
    },
};

export const Interactive: Story = {
    render: function ImageUploaderStory() {
        const [state, setState] = useState<'idle' | 'uploading' | 'uploaded'>('idle');
        const [images, setImages] = useState<string[]>([]);

        const handleUpload = () => {
            setState('uploading');
            setTimeout(() => {
                setState('uploaded');
                setImages(['https://i.pravatar.cc/150?u=logo']);
            }, 1500);
        };

        const handleRemove = () => {
            setImages([]);
            setState('idle');
        };

        return (
            <ImageUploader 
                state={state} 
                uploadedImages={images}
                onUploadPress={handleUpload}
                onRemoveImage={handleRemove}
            />
        );
    }
};
