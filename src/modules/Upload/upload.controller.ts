import {
    Controller,
    Post,
    Body,
    UseInterceptors,
} from '@nestjs/common';
import { UploadService } from './upload.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { uploadFileSchema } from './validation/upload.joi';
import { UploadFileDto } from './validation/upload.dto';
import { UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('upload')
export class UploadController {
    constructor(private readonly uploadService: UploadService) { }

    @Post()
    @UseInterceptors(FileInterceptor('file'))
    async uploadFile(
        @UploadedFile() file: Express.Multer.File,
        @Body(new JoiValidationPipe(uploadFileSchema)) body: UploadFileDto,
    ) {
        if (!file) {
            throw new Error('No file uploaded');
        }
        // folder يحدد مكان التخزين
        return this.uploadService.uploadFile(file, body.folder);
    }
}
