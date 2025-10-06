import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Course } from "src/modules/Courses/Entity/course.entity";
import { Upload } from "src/modules/Upload/Entity/upload.entity";

@Entity()
export class Lesson {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ type: 'text', nullable: true })
    content?: string;

    @Column({ nullable: true })
    videoUrl?: string;

    @Column({ nullable: true })
    publicId?: string; // ✅ new

    @Column({ default: false })
    isFreePreview: boolean;

    @Column({ nullable: true })
    order?: number; // ⬅️ optional

    @ManyToOne(() => Course, (course) => course.lessons, { onDelete: 'CASCADE' })
    course: Course;
    
    @OneToMany(() => Upload, upload => upload.lesson)
    uploads: Upload[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
    
}
