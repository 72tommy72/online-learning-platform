import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './Entity/user.entity';
import { UsersService } from './users.service';

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [UsersService],
    exports: [UsersService, TypeOrmModule], // ✅ أصدر TypeOrmModule علشان AuthGuard يقدر يستخدم UserRepository
})
export class UsersModule { }
