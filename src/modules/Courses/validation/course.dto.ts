import { IsNotEmpty, IsOptional, IsString, IsBoolean, IsUUID } from 'class-validator';

export class CreateCourseDto {
    @IsString()
    @IsNotEmpty()
    title!: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    thumbnail?: string;

    @IsUUID()
    @IsNotEmpty()
    categoryId!: string;

    @IsUUID()
    @IsNotEmpty()
    teacherId!: string;

    @IsBoolean()
    @IsOptional()
    isPublished?: boolean;
}

export class UpdateCourseDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    thumbnail?: string;

    @IsUUID()
    @IsOptional()
    categoryId?: string;

    @IsUUID()
    @IsOptional()
    teacherId?: string;

    @IsBoolean()
    @IsOptional()
    isPublished?: boolean;
}
