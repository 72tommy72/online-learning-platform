import { Controller, Post, Get, Patch, Delete, Param, Body } from '@nestjs/common';
import { ReviewService } from './review.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { createReviewSchema, updateReviewSchema } from './validation/review.joi';
import { CreateReviewDto, UpdateReviewDto } from './validation/review.dto';

@Controller('reviews')
export class ReviewController {
    constructor(private readonly reviewService: ReviewService) {}

    @Post()
    async create(@Body(new JoiValidationPipe(createReviewSchema)) body: CreateReviewDto) {
        const review = await this.reviewService.createReview(body);
        return {
            message: 'Review created successfully',
            statusCode: 201,
            review,
        };
    }

    @Get()
    async findAll() {
        const reviews = await this.reviewService.findAll();
        return {
            message: 'Reviews retrieved successfully',
            statusCode: 200,
            reviews,
        };
    }

    @Get('course/:courseId')
    async findByCourse(@Param('courseId') courseId: string) {
        const reviews = await this.reviewService.findByCourse(courseId);
        return {
            message: 'Course reviews retrieved successfully',
            statusCode: 200,
            reviews,
        };
    }

    @Get(':id')
    async findById(@Param('id') id: string) {
        const review = await this.reviewService.findById(id);
        return {
            message: 'Review retrieved successfully',
            statusCode: 200,
            review,
        };
    }

    @Patch(':id')
    async update(
        @Param('id') id: string,
        @Body(new JoiValidationPipe(updateReviewSchema)) body: UpdateReviewDto,
    ) {
        const review = await this.reviewService.update(id, body);
        return {
            message: 'Review updated successfully',
            statusCode: 200,
            review,
        };
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        const result = await this.reviewService.remove(id);
        return {
            message: result.message,
            statusCode: 200,
        };
    }
}
