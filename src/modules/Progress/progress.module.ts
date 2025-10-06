import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgressService } from './progress.service';
import { ProgressController } from './progress.controller';
import { User } from '../Users/Entity/user.entity';
import { Progress } from './Entity/progress.entity';
import { Course } from '../Courses/Entity/course.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Progress, User, Course])],
    controllers: [ProgressController],
    providers: [ProgressService],
    exports: [ProgressService],
})
export class ProgressModule {}
