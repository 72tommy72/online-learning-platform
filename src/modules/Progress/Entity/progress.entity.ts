import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
    Unique,
    JoinColumn,
} from 'typeorm';
import { Course } from 'src/modules/Courses/Entity/course.entity';
import { User } from 'src/modules/Users/Entity/user.entity';

@Entity('progress')
@Unique(['student', 'course'])
export class Progress {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'studentId' })
    student!: User;

    @ManyToOne(() => Course, { eager: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'courseId' })
    course!: Course;

    @Column({ type: 'float', default: 0 })
    percentage!: number;

    @Column({ default: false })
    completed!: boolean;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
