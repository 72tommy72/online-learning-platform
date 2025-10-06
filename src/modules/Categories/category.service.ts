import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './Entity/category.entity';
import { CreateCategoryDto, UpdateCategoryDto } from './validation/category.dto';

@Injectable()
export class CategoryService {
    constructor(
        @InjectRepository(Category)
        private readonly categoryRepository: Repository<Category>,
    ) { }

    // Create a new category
    async create(body: CreateCategoryDto) {
        const existingCategory = await this.categoryRepository.findOne({
            where: { name: body.name },
        });
        if (existingCategory) {
            throw new ConflictException('Category with this name already exists');
        }

        const category = this.categoryRepository.create(body);
        return this.categoryRepository.save(category);
    }

    // Get all categories
    async findAll() {
        return this.categoryRepository.find();
    }

    // Get a single category by id
    async findOne(id: string) {
        const category = await this.categoryRepository.findOne({ where: { id } });
        if (!category) {
            throw new NotFoundException('Category not found');
        }
        return category;
    }

    // Update category by id
    async update(id: string, body: UpdateCategoryDto) {
        const category = await this.findOne(id);
        Object.assign(category, body);
        return this.categoryRepository.save(category);
    }

    // Delete category by id
    async delete(id: string) {
        const category = await this.findOne(id);
        await this.categoryRepository.delete(id);
        return { message: 'Category deleted successfully', id };
    }
}
