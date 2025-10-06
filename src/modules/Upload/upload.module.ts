import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadService } from './upload.service';
import { UploadController } from './upload.controller';
import { Upload } from './Entity/upload.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Upload])],
    providers: [UploadService],
    controllers: [UploadController],
    exports: [UploadService], // ✅ أصدر UploadService
})
export class UploadModule { }
