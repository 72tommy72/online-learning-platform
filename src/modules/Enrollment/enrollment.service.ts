import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Enrollment } from './Entity/enrollment.entity';
import { CreateEnrollmentDto, UpdateEnrollmentDto } from './validation/enrollment.dto';

@Injectable()
export class EnrollmentService {
    constructor(
        @InjectRepository(Enrollment)
        private readonly enrollmentRepository: Repository<Enrollment>,
    ) {}

    // Create a new enrollment
    async enroll(body: CreateEnrollmentDto) {
        const enrollment = this.enrollmentRepository.create({
            student: { id: body.studentId },
            course: { id: body.courseId },
        });
        return await this.enrollmentRepository.save(enrollment);
    }

    // Get all enrollments
    async findAll() {
        return await this.enrollmentRepository.find();
    }

    // Get single enrollment by ID
    async findOne(id: string) {
        const enrollment = await this.enrollmentRepository.findOne({ where: { id } });
        if (!enrollment) throw new NotFoundException('Enrollment not found');
        return enrollment;
    }

    // Update enrollment (e.g. mark as completed)
    async update(id: string, body: UpdateEnrollmentDto) {
        const enrollment = await this.findOne(id);
        Object.assign(enrollment, body);
        return await this.enrollmentRepository.save(enrollment);
    }

    // Remove enrollment
    async remove(id: string) {
        const enrollment = await this.findOne(id);
        return await this.enrollmentRepository.remove(enrollment);
    }
}
