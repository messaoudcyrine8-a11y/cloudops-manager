
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Metric } from './entities/metric.entity.js';

@Injectable()
export class MonitoringService {
  constructor(
    @InjectRepository(Metric)
    private readonly metricsRepository: Repository<Metric>,
  ) {}

  async findAll(): Promise<Metric[]> {
    return this.metricsRepository.find();
  }

  async findOne(id: number): Promise<Metric> {
    const metric = await this.metricsRepository.findOne({
      where: { id },
    });

    if (!metric) {
      throw new NotFoundException(`Metric ${id} not found`);
    }

    return metric;
  }

  async create(data: Partial<Metric>): Promise<Metric> {
    const metric = this.metricsRepository.create(data);
    return this.metricsRepository.save(metric);
  }

  async update(id: number, data: Partial<Metric>): Promise<Metric> {
    const metric = await this.findOne(id);
    Object.assign(metric, data);
    return this.metricsRepository.save(metric);
  }

  async remove(id: number): Promise<void> {
    const metric = await this.findOne(id);
    await this.metricsRepository.remove(metric);
  }
}
