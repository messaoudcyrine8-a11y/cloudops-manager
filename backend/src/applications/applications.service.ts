
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Application } from './entities/application.entity.js';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectRepository(Application)
    private readonly applicationsRepository: Repository<Application>,
  ) {}

  async findAll(): Promise<Application[]> {
    return this.applicationsRepository.find();
  }

  async findOne(id: number): Promise<Application> {
    const application = await this.applicationsRepository.findOne({
      where: { id },
    });

    if (!application) {
      throw new NotFoundException(`Application ${id} not found`);
    }

    return application;
  }

  async create(data: Partial<Application>): Promise<Application> {
    const application = this.applicationsRepository.create(data);
    return this.applicationsRepository.save(application);
  }

  async update(
    id: number,
    data: Partial<Application>,
  ): Promise<Application> {
    const application = await this.findOne(id);
    Object.assign(application, data);
    return this.applicationsRepository.save(application);
  }

  async remove(id: number): Promise<void> {
    const application = await this.findOne(id);
    await this.applicationsRepository.remove(application);
  }
}
