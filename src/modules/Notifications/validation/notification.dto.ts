import { IsNotEmpty, IsUUID, IsOptional, IsBoolean } from 'class-validator';

export class CreateNotificationDto {
  @IsNotEmpty()
  title!: string;

  @IsNotEmpty()
  message!: string;

  @IsUUID()
  userId!: string;
}

export class UpdateNotificationDto {
  @IsBoolean()
  @IsOptional()
  isRead?: boolean;
}
