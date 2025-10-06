import {
  Controller,
  Get,
  UseGuards,
  Req,
  Patch,
  Body,
  Param,
  Delete,
} from '@nestjs/common';
import { AuthGuard } from 'src/modules/Auth/guard/auth/auth.guard';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { Roles } from 'src/decorator/roles/roles.decorator';
import { UsersService } from './users.service';
import {
  updatePasswordSchema,
  updateProfileSchema,
} from './validation/user.joi';
import {
  UpdatePasswordDto,
  UpdateProfileDto,
} from './validation/user.dto';
import { Request } from 'express';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ✅ Get all users (Admin only)
  @Get()
  @UseGuards(AuthGuard)
  @Roles(['admin'])
  async getAllUsers() {
    const users = await this.usersService.findAll();
    return {
      message: 'Users retrieved successfully',
      status: 200,
      users,
    };
  }

  // ✅ Get current logged-in user
  @Get('me')
  @UseGuards(AuthGuard)
  async getMe(@Req() req: Request) {
    return await this.usersService.findById(req.user.id);
  }

  // ✅ Delete user (Admin only)
  @Delete(':id')
  @UseGuards(AuthGuard)
  @Roles(['admin'])
  async deleteUser(@Param('id') id: string) {
    return await this.usersService.delete(id);
  }

  // ✅ Update password (Logged user)
  @Patch('update-user-password')
  @UseGuards(AuthGuard)
  async updateUserPassword(
    @Req() req: Request,
    @Body(new JoiValidationPipe(updatePasswordSchema))
    body: UpdatePasswordDto,
  ) {
    return await this.usersService.updatePassword(req.user.id, body);
  }

  // ✅ Update profile (Logged user)
  @Patch('me')
  @UseGuards(AuthGuard)
  async updateMe(
    @Req() req: Request,
    @Body(new JoiValidationPipe(updateProfileSchema))
    body: UpdateProfileDto,
  ) {
    return await this.usersService.updateProfile(req.user.id, body);
  }

  // ✅ Update role (Admin only)
  @Patch(':id')
  @UseGuards(AuthGuard)
  @Roles(['admin'])
  async updateRole(
    @Param('id') id: string,
    @Body() body: { role: string },
  ) {
    return await this.usersService.updateRole(id, body.role);
  }
}
