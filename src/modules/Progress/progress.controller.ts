import { Controller, Post, Get, Patch, Delete, Param, Body } from '@nestjs/common';
import { ProgressService } from './progress.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import {
    createProgressSchema,
    updateProgressSchema,
} from './validation/progress.joi';
import { CreateProgressDto, UpdateProgressDto } from './validation/progress.dto';

@Controller('progress')
export class ProgressController {
    constructor(private readonly progressService: ProgressService) { }

    @Post()
    async create(
        @Body(new JoiValidationPipe(createProgressSchema)) body: CreateProgressDto,
    ) {
        const progress = await this.progressService.createProgress(body);
        return {
            message: 'Progress created successfully',
            status: 201,
            progress,
        };
    }

    @Get()
    async findAll() {
        const progress = await this.progressService.findAll();
        return {
            message: 'Progress retrieved successfully',
            status: 200,
            progress,
        };
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        const progress = await this.progressService.findOne(id);
        return {
            message: 'Progress retrieved successfully',
            status: 200,
            progress,
        };
    }

    @Patch(':id')
    async update(
        @Param('id') id: string,
        @Body(new JoiValidationPipe(updateProgressSchema)) body: UpdateProgressDto,
    ) {
        const progress = await this.progressService.update(id, body);
        return {
            message: 'Progress updated successfully',
            status: 200,
            progress,
        };
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        const result = await this.progressService.remove(id);
        return {
            message: result.message,
            status: 200,
        };
    }
}
