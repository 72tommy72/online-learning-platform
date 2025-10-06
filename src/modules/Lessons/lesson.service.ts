import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateLessonDto } from './validation/lesson.dto';
import { Lesson } from './Entity/lesson.entity';
import { Course } from '../Courses/Entity/course.entity';

@Injectable()
export class LessonService {
    constructor(
        @InjectRepository(Lesson)
        private readonly lessonRepository: Repository<Lesson>,

        @InjectRepository(Course)
        private readonly courseRepository: Repository<Course>,
    ) { }

    // 🟢 Create a new lesson
    async createLesson(dto: CreateLessonDto): Promise<Lesson> {
        const course = await this.courseRepository.findOne({ where: { id: dto.courseId } });
        if (!course) throw new NotFoundException('Course not found');

        const lesson = this.lessonRepository.create({
            title: dto.title,
            content: dto.content,
            isFreePreview: dto.isFreePreview ?? false,
            course,
            videoUrl: (dto as any).videoUrl,
            publicId: (dto as any).publicId,
        });

        return this.lessonRepository.save(lesson);
    }

    // 🔵 Get all lessons
    async getAllLessons(): Promise<Lesson[]> {
        return this.lessonRepository.find({
            relations: ['course'],
            order: { createdAt: 'DESC' },
        });
    }

    // 🔵 Get lesson by ID
    async getLessonById(id: string): Promise<Lesson> {
        const lesson = await this.lessonRepository.findOne({
            where: { id },
            relations: ['course'],
        });
        if (!lesson) throw new NotFoundException('Lesson not found');
        return lesson;
    }

    // 🟠 Update lesson
    async updateLesson(id: string, dto: Partial<CreateLessonDto>): Promise<Lesson> {
        const lesson = await this.getLessonById(id);

        if (dto.courseId) {
            const course = await this.courseRepository.findOne({ where: { id: dto.courseId } });
            if (!course) throw new NotFoundException('Course not found');
            lesson.course = course;
        }

        Object.assign(lesson, dto);
        return this.lessonRepository.save(lesson);
    }

    // 🔴 Delete lesson
    async deleteLesson(id: string): Promise<{ message: string }> {
        const lesson = await this.getLessonById(id);
        await this.lessonRepository.remove(lesson);
        return { message: 'Lesson deleted successfully' };
    }
}
