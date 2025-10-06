import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { ConfigService } from '@nestjs/config';
import { UploadApiResponse } from 'cloudinary';

@Injectable()
export class UploadService {
    constructor(private readonly configService: ConfigService) {
        cloudinary.config({
            cloud_name: this.configService.get<string>('CLOUD_NAME'),
            api_key: this.configService.get<string>('API_KEY'),
            api_secret: this.configService.get<string>('API_SECRET'),
        });
    }

    async uploadFile(file: Express.Multer.File, folder: string) {
        try {
            const result: UploadApiResponse = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        resource_type: 'auto',
                        folder: `${this.configService.get<string>('FOLDER_CLOUD_NAME')}/${folder}`,
                    },
                    (error, result) => {
                        if (error) return reject(error);
                        if (!result) return reject(new Error('Upload result is undefined'));
                        resolve(result);
                    },
                );
                uploadStream.end(file.buffer);
            });

            return new Promise<UploadApiResponse>((resolve, reject) => {
                cloudinary.uploader.upload_stream(
                    {
                        folder,
                        resource_type: 'auto',
                    },
                    (error, result) => {
                        if (error) return reject(error);
                        if (!result) return reject(new Error('Upload result is undefined'));
                        resolve(result);
                    },
                ).end(file.buffer);
            });

        } catch (error) {
            throw new InternalServerErrorException(
                (error as any)?.message || 'File upload failed',
            );
        }
    }
}
