import { Controller, Post, Body, Get, Param, Patch, Delete, ParseUUIDPipe } from '@nestjs/common';
import { CategoryService } from './category.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { createCategorySchema, updateCategorySchema } from './validation/category.joi';
import { CreateCategoryDto, UpdateCategoryDto } from './validation/category.dto';

@Controller('categories')
export class CategoryController {
    constructor(private readonly categoryService: CategoryService) {}

    // Create a new category
    @Post()
    create(@Body(new JoiValidationPipe(createCategorySchema)) body: CreateCategoryDto) {
        return this.categoryService.create(body);
    }

    // Get all categories
    @Get()
    findAll() {
        return this.categoryService.findAll();
    }

    // Get a specific category by ID
    @Get(':id')
    findOne(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.categoryService.findOne(id);
    }

    // Update category details
    @Patch(':id')
    update(
        @Param('id', new ParseUUIDPipe()) id: string,
        @Body(new JoiValidationPipe(updateCategorySchema)) body: UpdateCategoryDto,
    ) {
        return this.categoryService.update(id, body);
    }

    // Delete category
    @Delete(':id')
    remove(@Param('id', new ParseUUIDPipe()) id: string) {
        return this.categoryService.delete(id);
    }
}
