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

@Entity('reviews')
@Unique(['student', 'course']) // كل طالب يقدر يعمل Review مرة واحدة على نفس الكورس
export class Review {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ type: 'float' })
    rating!: number;

    @Column({ type: 'text', nullable: true })
    comment?: string;

    @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'studentId' })
    student!: User;

    @ManyToOne(() => Course, { eager: true, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'courseId' })
    course!: Course;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
