import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './Entity/course.entity';
import { Category } from '../Categories/Entity/category.entity';
import { User } from '../Users/Entity/user.entity';
import { CreateCourseDto, UpdateCourseDto } from './validation/course.dto';

@Injectable()
export class CourseService {
    constructor(
        @InjectRepository(Course)
        private readonly courseRepository: Repository<Course>,

        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) {}

    /** Create a new course */
    async create(body: CreateCourseDto) {
        const category = await this.categoryRepository.findOne({ where: { id: body.categoryId } });
        if (!category) throw new NotFoundException('Category not found');

        const teacher = await this.userRepository.findOne({ where: { id: body.teacherId } });
        if (!teacher) throw new NotFoundException('Teacher not found');

        const course = this.courseRepository.create({
            title: body.title,
            description: body.description,
            thumbnail: body.thumbnail,
            isPublished: body.isPublished ?? false,
            category,
            teacher,
        });

        return await this.courseRepository.save(course);
    }

    /** Get all courses */
    async findAll() {
        return await this.courseRepository.find({
            relations: ['category', 'teacher'],
            order: { createdAt: 'DESC' }, // Optional: newest first
        });
    }

    /** Get a specific course by ID */
    async findOne(id: string) {
        const course = await this.courseRepository.findOne({
            where: { id },
            relations: ['category', 'teacher', 'lessons'],
        });

        if (!course) throw new NotFoundException('Course not found');
        return course;
    }

    /** Update a course by ID */
    async update(id: string, body: UpdateCourseDto) {
        const course = await this.findOne(id);

        if (body.categoryId) {
            const category = await this.categoryRepository.findOne({ where: { id: body.categoryId } });
            if (!category) throw new NotFoundException('Category not found');
            course.category = category;
        }

        if (body.teacherId) {
            const teacher = await this.userRepository.findOne({ where: { id: body.teacherId } });
            if (!teacher) throw new NotFoundException('Teacher not found');
            course.teacher = teacher;
        }

        Object.assign(course, body);
        return await this.courseRepository.save(course);
    }

    /** Delete a course by ID */
    async delete(id: string) {
        const course = await this.findOne(id);
        await this.courseRepository.remove(course);
        return { message: 'Course deleted successfully', id };
    }
}
