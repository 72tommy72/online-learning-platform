import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReviewService } from './review.service';
import { ReviewController } from './review.controller';
import { Review } from './Entity/review.entity';
import { User } from '../Users/Entity/user.entity';
import { Course } from '../Courses/Entity/course.entity';


@Module({
    imports: [TypeOrmModule.forFeature([Review, User, Course])],
    controllers: [ReviewController],
    providers: [ReviewService],
    exports: [ReviewService],
})
export class ReviewModule { }
