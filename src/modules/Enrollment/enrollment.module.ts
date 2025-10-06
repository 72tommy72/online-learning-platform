import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EnrollmentService } from './enrollment.service';
import { EnrollmentController } from './enrollment.controller';
import { Enrollment } from './Entity/enrollment.entity';
import { User } from '../Users/Entity/user.entity';
import { Course } from '../Courses/Entity/course.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Enrollment, User, Course])],
    controllers: [EnrollmentController],
    providers: [EnrollmentService],
    exports: [EnrollmentService],
})
export class EnrollmentModule {}
