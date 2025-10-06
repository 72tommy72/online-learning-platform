import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Course } from 'src/modules/Courses/Entity/course.entity';
import { Notification } from 'src/modules/Notifications/Entity/notification.entity';
import { Upload } from 'src/modules/Upload/Entity/upload.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  userName!: string;

  @Column({ select: false })
  password!: string;

  @Column({ default: false })
  isConfirmed!: boolean;

  @Column({ type: 'json', nullable: true })
  activationToken?: any;

  @Column({ type: 'json', nullable: true })
  resetToken?: any;

  @Column({ type: 'timestamp', nullable: true })
  resetTokenExpire?: Date | null;

  @Column({ default: false })
  isLogged!: boolean;

  @Column({ type: 'json', nullable: true })
  refreshToken?: any;

  @Column({ default: 'user' })
  role!: string;

  @Column({ type: 'timestamp', nullable: true })
  lastLogin?: Date | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @OneToMany(() => Course, (course) => course.teacher)
  courses: Course[];

  @OneToMany(() => Notification, (notification) => notification.user)
  notifications: Notification[];

  @OneToMany(() => Upload, (upload) => upload.uploadedBy)
  uploads: Upload[]; // ✅ أضف العلاقة دي
}
