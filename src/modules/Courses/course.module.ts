import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseService } from './course.service';
import { CourseController } from './course.controller';
import { Course } from './Entity/course.entity';
import { Category } from '../Categories/Entity/category.entity';
import { User } from '../Users/Entity/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Course, Category, User])],
    providers: [CourseService],
    controllers: [CourseController],
    exports: [CourseService],
})
export class CourseModule { }
