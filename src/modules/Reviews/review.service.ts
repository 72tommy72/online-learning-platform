import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './Entity/review.entity';
import { CreateReviewDto, UpdateReviewDto } from './validation/review.dto';
import { User } from '../Users/Entity/user.entity';
import { Course } from '../Courses/Entity/course.entity';

@Injectable()
export class ReviewService {
    constructor(
        @InjectRepository(Review)
        private readonly reviewRepository: Repository<Review>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        @InjectRepository(Course)
        private readonly courseRepository: Repository<Course>,
    ) { }

    async createReview(dto: CreateReviewDto) {
        const student = await this.userRepository.findOne({ where: { id: dto.studentId } });
        const course = await this.courseRepository.findOne({ where: { id: dto.courseId } });

        if (!student) throw new NotFoundException('Student not found');
        if (!course) throw new NotFoundException('Course not found');

        const review = this.reviewRepository.create({
            student,
            course,
            rating: dto.rating,
            comment: dto.comment,
        });

        return this.reviewRepository.save(review);
    }

    async findAll() {
        return this.reviewRepository.find();
    }

    async findByCourse(courseId: string) {
        const reviews = await this.reviewRepository.find({
            where: { course: { id: courseId } },
        });

        if (!reviews || reviews.length === 0) {
            throw new NotFoundException('No reviews found for this course');
        }

        return reviews;
    }

    async findById(id: string) {
        const review = await this.reviewRepository.findOne({ where: { id } });
        if (!review) throw new NotFoundException('Review not found');
        return review;
    }

    async update(id: string, dto: UpdateReviewDto) {
        const review = await this.findById(id);
        Object.assign(review, dto);
        return this.reviewRepository.save(review);
    }

    async remove(id: string) {
        const review = await this.findById(id);
        await this.reviewRepository.remove(review);
        return { message: 'Review deleted successfully' };
    }
}
