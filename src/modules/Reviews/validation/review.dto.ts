import { IsUUID, IsNumber, Min, Max, IsOptional, IsString } from 'class-validator';

export class CreateReviewDto {
  @IsUUID()
  readonly studentId!: string;

  @IsUUID()
  readonly courseId!: string;

  @IsNumber()
  @Min(1)
  @Max(5)
  readonly rating!: number;

  @IsOptional()
  @IsString()
  readonly comment?: string;
}

export class UpdateReviewDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  readonly rating?: number;

  @IsOptional()
  @IsString()
  readonly comment?: string;
}
