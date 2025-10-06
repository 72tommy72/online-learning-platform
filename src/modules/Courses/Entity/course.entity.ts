import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    OneToMany,
} from 'typeorm';
import { Category } from 'src/modules/Categories/Entity/category.entity';
import { Lesson } from 'src/modules/Lessons/Entity/lesson.entity';
import { User } from 'src/modules/Users/Entity/user.entity';

@Entity('courses')
export class Course {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    title!: string;

    @Column({ type: 'text', nullable: true })
    description?: string;

    @Column({ nullable: true })
    thumbnail?: string;

    @Column({ default: false })
    isPublished!: boolean;

    // Relation with Category (set null when category deleted)
    @ManyToOne(() => Category, (category) => category.courses, {
        eager: true,
        onDelete: 'SET NULL',
        nullable: true,
    })
    category?: Category | null;

    // Relation with User (set null when teacher deleted)
    @ManyToOne(() => User, (user) => user.courses, {
        eager: true,
        onDelete: 'SET NULL',
        nullable: true,
    })
    teacher?: User | null;

    // Relation with Lesson
    @OneToMany(() => Lesson, (lesson) => lesson.course)
    lessons!: Lesson[];

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
