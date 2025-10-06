import { Controller, Post, Body, Get, Param, Patch, Delete, ParseUUIDPipe } from '@nestjs/common';
import { CourseService } from './course.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { createCourseSchema, updateCourseSchema } from './validation/course.joi';
import { CreateCourseDto, UpdateCourseDto } from './validation/course.dto';

@Controller('courses')
export class CourseController {
    constructor(private readonly courseService: CourseService) {}

    // Create a new course
    @Post()
    create(@Body(new JoiValidationPipe(createCourseSchema)) body: CreateCourseDto) {
        return this.courseService.create(body);
    }

    // Get all courses
    @Get()
    findAll() {
        return this.courseService.findAll();
    }

    // Get a course by ID
    @Get(':id')
    findOne(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.courseService.findOne(id);
    }

    // Update a course
    @Patch(':id')
    update(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body(new JoiValidationPipe(updateCourseSchema)) body: UpdateCourseDto,
    ) {
        return this.courseService.update(id, body);
    }

    // Delete a course
    @Delete(':id')
    remove(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.courseService.delete(id);
    }
}
