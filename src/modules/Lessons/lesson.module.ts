import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LessonService } from './lesson.service';
import { LessonController } from './lesson.controller';
import { Lesson } from './Entity/lesson.entity';
import { Course } from '../Courses/Entity/course.entity';
import { UsersModule } from '../Users/users.module';
import { AuthModule } from '../Auth/auth.module';
import { UploadModule } from '../Upload/upload.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Lesson, Course]),
    UsersModule,   // علشان UserRepository
    AuthModule,    // علشان JwtService
    UploadModule,  // ✅ علشان UploadService
  ],
  controllers: [LessonController],
  providers: [LessonService],
})
export class LessonModule {}
