import { Controller, Post, Get, Patch, Delete, Body, Param } from '@nestjs/common';
import { EnrollmentService } from './enrollment.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import {
    createEnrollmentSchema,
    updateEnrollmentSchema,
} from './validation/enrollment.joi';
import { CreateEnrollmentDto, UpdateEnrollmentDto } from './validation/enrollment.dto';

@Controller('enrollments')
export class EnrollmentController {
    constructor(private readonly enrollmentService: EnrollmentService) {}

    // Enroll a student in a course
    @Post()
    async create(
        @Body(new JoiValidationPipe(createEnrollmentSchema)) body: CreateEnrollmentDto,
    ) {
        return await this.enrollmentService.enroll(body);
    }

    // Get all enrollments
    @Get()
    async findAll() {
        return await this.enrollmentService.findAll();
    }

    // Get enrollment by ID
    @Get(':id')
    async findOne(@Param('id') id: string) {
        return await this.enrollmentService.findOne(id);
    }

    // Update enrollment
    @Patch(':id')
    async update(
        @Param('id') id: string,
        @Body(new JoiValidationPipe(updateEnrollmentSchema)) body: UpdateEnrollmentDto,
    ) {
        return await this.enrollmentService.update(id, body);
    }

    // Delete enrollment
    @Delete(':id')
    async remove(@Param('id') id: string) {
        return await this.enrollmentService.remove(id);
    }
}
