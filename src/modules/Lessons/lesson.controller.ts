import {
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Body,
  Req,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { multerOptions } from 'src/Utils/multer';
import { AuthGuard } from 'src/modules/Auth/guard/auth/auth.guard';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { createLessonSchema } from './validation/lesson.joi';
import { CreateLessonDto } from './validation/lesson.dto';
import { LessonService } from './lesson.service';
import { UploadService } from '../Upload/upload.service';

@Controller('lessons')
export class LessonController {
  constructor(
    private readonly lessonService: LessonService,
    private readonly uploadService: UploadService,
  ) { }
  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('file', multerOptions))
  async createLesson(
    @UploadedFile() file: Express.Multer.File,
    @Body(new JoiValidationPipe(createLessonSchema)) body: CreateLessonDto,
    @Req() req: any,
  ) {
    let uploaded: { secure_url: string; public_id: string } | null = null;

    if (file) {
      uploaded = await this.uploadService.uploadFile(file, 'lms/lessons');
    }

    return this.lessonService.createLesson({
      ...body,
      videoUrl: uploaded ? uploaded.secure_url : null,
      publicId: uploaded ? uploaded.public_id : null,
    });
  }

}
