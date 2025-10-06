import { Course } from 'src/modules/Courses/Entity/course.entity';
import { User } from 'src/modules/Users/Entity/user.entity';
import {
    Entity,
    PrimaryGeneratedColumn,
    ManyToOne,
    CreateDateColumn,
    Column,
    Unique,
} from 'typeorm';

@Entity()
@Unique(['student', 'course']) // Prevent duplicate enrollment
export class Enrollment {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    // A student can enroll in many courses
    @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
    student: User;

    // A course can have many students
    @ManyToOne(() => Course, { eager: true, onDelete: 'CASCADE' })
    course: Course;

    @Column({ default: false })
    completed: boolean;

    @CreateDateColumn()
    enrolledAt: Date;
}
