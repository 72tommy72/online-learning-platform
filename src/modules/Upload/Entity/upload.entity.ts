import { Lesson } from 'src/modules/Lessons/Entity/lesson.entity';
import { User } from 'src/modules/Users/Entity/user.entity';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
} from 'typeorm';

@Entity('uploads')
export class Upload {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    originalName: string;

    @Column()
    fileName: string;

    @Column()
    url: string;

    @Column({ nullable: true })
    type: string; // video, image, pdf

    @Column({ nullable: true })
    size: number;

    @ManyToOne(() => Lesson, (lesson) => lesson.uploads, { nullable: true, onDelete: 'SET NULL' })
    lesson: Lesson;

    @ManyToOne(() => User, (user) => user.uploads, { nullable: true, onDelete: 'SET NULL' })
    uploadedBy: User;

    @CreateDateColumn()
    createdAt: Date;
}
