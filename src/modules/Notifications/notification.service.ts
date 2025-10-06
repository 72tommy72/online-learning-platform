import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { Notification } from './Entity/notification.entity';

@Injectable()
export class NotificationService {
    constructor(
        @InjectRepository(Notification)
        private readonly notificationRepository: Repository<Notification>,
    ) { }
    async create(body) {
        return this.notificationRepository.save(body);
    }
    async findAllForUser(userId: string) {
        return this.notificationRepository.find({
            where: {
                user: {
                    id: userId,
                },
            } as FindOptionsWhere<Notification>,
        });
    }
    async markAsRead(id: string) {
        return this.notificationRepository.update(id, {
            isRead: true,
        } as Partial<Notification>);
    }
    async delete(id: string) {
        return this.notificationRepository.delete(id);
    }
}
