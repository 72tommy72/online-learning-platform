import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import Joi from 'joi';
import { ConfigModule } from '@nestjs/config';
import { CategoryModule } from './modules/Categories/category.module';
import { EnrollmentModule } from './modules/Enrollment/enrollment.module';
import { CourseModule } from './modules/Courses/course.module';
import { UsersModule } from './modules/Users/users.module';
import { UploadModule } from './modules/Upload/upload.module';
import { LessonModule } from './modules/Lessons/lesson.module';
import { NotificationModule } from './modules/Notifications/notification.module';
import { ProgressModule } from './modules/Progress/progress.module';
import { ReviewModule } from './modules/Reviews/review.module';
import { AuthModule } from './modules/Auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', // أو mysql/mariadb
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '2762002',
      database: 'lms',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    AppModule,
    AuthModule,
    CategoryModule,
    CourseModule,
    EnrollmentModule,
    LessonModule,
    NotificationModule,
    ProgressModule,
    ReviewModule,
    UploadModule,
    UsersModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ConfigModule.forRoot({
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test', 'provision')
          .default('development'),
        PORT: Joi.number().port().default(3000),
      }),
      validationOptions: {
        allowUnknown: true,
        abortEarly: false,
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
