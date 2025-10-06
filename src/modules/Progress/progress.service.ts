import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Progress } from './Entity/progress.entity';
import { CreateProgressDto, UpdateProgressDto } from './validation/progress.dto';
import { User } from '../Users/Entity/user.entity';
import { Course } from '../Courses/Entity/course.entity';

@Injectable()
export class ProgressService {
    constructor(
        @InjectRepository(Progress)
        private readonly progressRepository: Repository<Progress>,
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        @InjectRepository(Course)
        private readonly courseRepository: Repository<Course>,
    ) { }

    async createProgress(dto: CreateProgressDto) {
        const student = await this.userRepository.findOne({ where: { id: dto.studentId } });
        const course = await this.courseRepository.findOne({ where: { id: dto.courseId } });

        if (!student) throw new NotFoundException('Student not found');
        if (!course) throw new NotFoundException('Course not found');

        const progress = this.progressRepository.create({
            student,
            course,
            percentage: dto.percentage ?? 0,
        });

        return this.progressRepository.save(progress);
    }

    async findAll() {
        return this.progressRepository.find();
    }

    async findOne(id: string) {
        const progress = await this.progressRepository.findOne({ where: { id } });
        if (!progress) throw new NotFoundException('Progress not found');
        return progress;
    }

    async update(id: string, dto: UpdateProgressDto) {
        const progress = await this.findOne(id);
        Object.assign(progress, dto);
        return this.progressRepository.save(progress);
    }

    async remove(id: string) {
        const progress = await this.findOne(id);
        await this.progressRepository.remove(progress);
        return { message: 'Progress deleted successfully' };
    }
}
