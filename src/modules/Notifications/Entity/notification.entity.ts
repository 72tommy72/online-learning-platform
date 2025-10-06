import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    CreateDateColumn,
} from 'typeorm';
import { User } from 'src/modules/Users/Entity/user.entity';

@Entity('notifications')
export class Notification {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column('text')
    message: string;

    @Column({ default: false })
    isRead: boolean;

    // ✅ العلاقة الصح هنا
    @ManyToOne(() => User, (user) => user.notifications, {
        onDelete: 'CASCADE',
        eager: true,
    })
    user: User;

    @CreateDateColumn()
    createdAt: Date;
}
