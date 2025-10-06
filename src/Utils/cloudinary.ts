import { v2 as cloudinary, UploadApiResponse, UploadApiErrorResponse } from 'cloudinary';
import { Readable } from 'stream';

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.API_KEY,
    api_secret: process.env.API_SECRET,
});

/**
 * Upload a buffer to Cloudinary
 */
export const uploadBufferToCloudinary = (
    buffer: Buffer,
    folder = 'online-learning-platform',
): Promise<{ secure_url: string; public_id: string }> => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder,
                resource_type: 'auto',
            },
            (error: UploadApiErrorResponse | undefined, result: UploadApiResponse | undefined) => {
                if (error) return reject(error);
                if (!result) return reject(new Error('No result returned from Cloudinary'));
                resolve({
                    secure_url: result.secure_url,
                    public_id: result.public_id,
                });
            },
        );

        // إنشاء Readable Stream يدويًا وتأكد من إنه ينهي الـ stream
        const readable = new Readable();
        readable._read = () => {}; // ضروري
        readable.push(buffer);
        readable.push(null);
        readable.pipe(stream);
    });
};
