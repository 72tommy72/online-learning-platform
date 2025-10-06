import { IsUUID, IsOptional, IsBoolean } from 'class-validator';

export class CreateEnrollmentDto {
    @IsUUID()
    studentId: string;

    @IsUUID()
    courseId: string;
}

export class UpdateEnrollmentDto {
    @IsBoolean()
    @IsOptional()
    completed?: boolean;
}
