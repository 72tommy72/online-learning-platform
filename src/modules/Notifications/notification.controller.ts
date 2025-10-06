import { Controller, Post, Get, Patch, Delete, Body, Param } from '@nestjs/common';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import {
    createNotificationSchema,
    updateNotificationSchema,
} from './validation/notification.joi';
import { CreateNotificationDto } from './validation/notification.dto';
import { NotificationService } from './notification.service';

@Controller('notifications')
export class NotificationController {
    constructor(private readonly notificationService: NotificationService) { }

    @Post()
    create(
        @Body(new JoiValidationPipe(createNotificationSchema)) body: CreateNotificationDto,
    ) {
        return this.notificationService.create(body);
    }

    @Get(':userId')
    findAllForUser(@Param('userId') userId: string) {
        return this.notificationService.findAllForUser(userId);
    }

    @Patch(':id/mark-as-read')
    markAsRead(@Param('id') id: string) {
        return this.notificationService.markAsRead(id);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.notificationService.delete(id);
    }
}
