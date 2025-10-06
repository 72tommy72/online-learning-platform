import { IsUUID, IsNumber, IsOptional, IsBoolean, Min, Max } from 'class-validator';

export class CreateProgressDto {
    @IsUUID()
    readonly studentId!: string;

    @IsUUID()
    readonly courseId!: string;

    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(100)
    readonly percentage?: number;
}

export class UpdateProgressDto {
    @IsOptional()
    @IsNumber()
    @Min(0)
    @Max(100)
    readonly percentage?: number;

    @IsOptional()
    @IsBoolean()
    readonly completed?: boolean;
}
