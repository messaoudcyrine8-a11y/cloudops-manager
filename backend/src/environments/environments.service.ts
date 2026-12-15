
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Environment } from './entities/environment.entity.js';

@Injectable()
export class EnvironmentsService {
  constructor(
    @InjectRepository(Environment)
    private readonly environmentsRepository: Repository<Environment>,
  ) {}

  async findAll(): Promise<Environment[]> {
    return this.environmentsRepository.find();
  }

  async findOne(id: number): Promise<Environment> {
    const environment = await this.environmentsRepository.findOne({
      where: { id },
    });

    if (!environment) {
      throw new NotFoundException(`Environment ${id} not found`);
    }

    return environment;
  }

  async create(data: Partial<Environment>): Promise<Environment> {
    const environment = this.environmentsRepository.create(data);
    return this.environmentsRepository.save(environment);
  }

  async update(
    id: number,
    data: Partial<Environment>,
  ): Promise<Environment> {
    const environment = await this.findOne(id);
    Object.assign(environment, data);
    return this.environmentsRepository.save(environment);
  }

  async remove(id: number): Promise<void> {
    const environment = await this.findOne(id);
    await this.environmentsRepository.remove(environment);
  }
}
