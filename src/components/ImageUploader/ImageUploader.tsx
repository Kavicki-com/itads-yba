import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import styled from 'styled-components/native';
import { OutlineButton } from '../OutlineButton';
import { ProgressBar } from '../ProgressBar';
import { Text } from '../Text';

export type ImageUploaderState = 'idle' | 'uploading' | 'uploaded';

export interface ImageUploaderProps {
    /** Current state of the uploader */
    state?: ImageUploaderState;
    /** Upload progress percentage (0 to 100) */
    progress?: number;
    /** List of uploaded image URIs */
    uploadedImages?: string[];
    /** Callback when 'Tirar Foto' is pressed */
    onTakePhoto?: () => void;
    /** Callback when 'Enviar logotipo' is pressed */
    onUploadPress?: () => void;
    /** Callback when an image is removed */
    onRemoveImage?: (uri: string) => void;
    /** ID for automated testing */
    testID?: string;
}

const Container = styled.View<{ $isUploaded: boolean }>`
    width: 100%;
    max-width: 328px;
    border-width: 1px;
    border-color: ${(props: any) => props.theme.colors.content.primary};
    border-style: dashed;
    border-radius: ${(props: any) => props.theme.borders.radius.m || 8}px;
    padding: ${(props: any) => props.theme.spacing.padding.s || 8}px;
    gap: ${(props: any) => props.theme.spacing.gap.s || 8}px;
    align-items: center;
`;

const InstructionText = styled(Text)`
    color: ${(props: any) => props.theme.colors.content.dark};
    font-size: 12px;
    font-weight: 500;
    width: 100%;
`;

const ThumbnailContainer = styled.View`
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
    width: 100%;
`;

const ThumbnailWrapper = styled.View`
    width: 56px;
    height: 56px;
    border-radius: 8px;
    position: relative;
    background-color: ${(props: any) => props.theme.colors.surface.grey};
`;

const ThumbnailImage = styled.Image`
    width: 100%;
    height: 100%;
    border-radius: 8px;
`;

const RemoveBadge = styled.Pressable`
    position: absolute;
    top: -4px;
    right: -4px;
    width: 16px;
    height: 16px;
    background-color: ${(props: any) => props.theme.colors.surface.error || '#f2415a'};
    border-radius: 8px;
    align-items: center;
    justify-content: center;
    z-index: 1;
`;

export const ImageUploader: React.FC<ImageUploaderProps> = ({
    state = 'idle',
    progress = 0,
    uploadedImages = [],
    onTakePhoto,
    onUploadPress,
    onRemoveImage,
    testID,
}) => {
    const isUploaded = state === 'uploaded';
    const isUploading = state === 'uploading';

    // Light green / primary-light border/text if uploaded
    const buttonVariant = isUploaded ? 'disabled' : 'default'; // I'll use a specific style if needed, but the Figma code used a light color.

    return (
        <Container $isUploaded={isUploaded} testID={testID}>
            {state !== 'uploaded' && (
                <ProgressBar progress={isUploading ? 100 : progress} />
            )}

            {isUploaded && uploadedImages?.length > 0 && (
                <ThumbnailContainer>
                    {uploadedImages?.map((uri, index) => (
                        <ThumbnailWrapper key={`thumb-${index}`}>
                            <ThumbnailImage source={{ uri }} />
                            <RemoveBadge onPress={() => onRemoveImage?.(uri)}>
                                <MaterialCommunityIcons name="close" size={10} color="#fff" />
                            </RemoveBadge>
                        </ThumbnailWrapper>
                    ))}
                </ThumbnailContainer>
            )}

            <InstructionText variant="label/s">
                Selecione arquivos do tipo: JPG ou PNG
            </InstructionText>

            <OutlineButton
                label="Tirar Foto"
                iconRight={<MaterialCommunityIcons name="camera-plus-outline" size={20} />}
                onPress={onTakePhoto}
                style={{
                    width: '100%',
                    borderColor: isUploaded ? '#98d2ac' : undefined,
                    color: isUploaded ? '#98d2ac' : undefined
                }}
            />

            <OutlineButton
                label="Enviar arquivo"
                iconRight={<MaterialCommunityIcons name="cloud-upload-outline" size={20} />}
                onPress={onUploadPress}
                style={{
                    width: '100%',
                    borderColor: isUploaded ? '#98d2ac' : undefined,
                    color: isUploaded ? '#98d2ac' : undefined
                }}
            />
        </Container>
    );
};
