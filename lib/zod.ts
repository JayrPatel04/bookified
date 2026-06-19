import { z } from 'zod';
import {
    ACCEPTED_IMAGE_TYPES,
    ACCEPTED_PDF_TYPES,
    DEFAULT_VOICE,
    MAX_FILE_SIZE,
    MAX_IMAGE_SIZE,
} from '@/lib/constants';

export const UploadSchema = z.object({
    pdfFile: z
        .custom<File | undefined>((file) => file === undefined || file instanceof File)
        .refine((file) => file instanceof File, 'Please upload a PDF file')
        .refine(
            (file) => !(file instanceof File) || file.size <= MAX_FILE_SIZE,
            'PDF must be less than 50MB'
        )
        .refine(
            (file) => !(file instanceof File) || ACCEPTED_PDF_TYPES.includes(file.type),
            'File must be a PDF'
        ),
    coverImage: z
        .custom<File | undefined>((file) => file === undefined || file instanceof File)
        .optional()
        .refine(
            (file) => !file || file.size <= MAX_IMAGE_SIZE,
            'Cover image must be less than 10MB'
        )
        .refine(
            (file) => !file || ACCEPTED_IMAGE_TYPES.includes(file.type),
            'Cover must be a JPEG, PNG, or WebP image'
        ),
    title: z.string().trim().min(1, 'Title is required').max(200, 'Title is too long'),
    author: z.string().trim().min(1, 'Author name is required').max(100, 'Author name is too long'),
    voice: z.string().min(1, 'Please select a voice'),
});

export type UploadFormInput = z.input<typeof UploadSchema>;
export type UploadFormOutput = z.output<typeof UploadSchema>;

export const uploadFormDefaultValues: UploadFormInput = {
    title: '',
    author: '',
    voice: DEFAULT_VOICE,
    pdfFile: undefined,
    coverImage: undefined,
};
