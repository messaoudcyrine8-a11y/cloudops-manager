
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alert } from './entities/alert.entity.js';

@Injectable()
export class AlertsService {
  constructor(
    @InjectRepository(Alert)
    private readonly alertsRepository: Repository<Alert>,
  ) {}

  async findAll(): Promise<Alert[]> {
    return this.alertsRepository.find();
  }

  async findOne(id: number): Promise<Alert> {
    const alert = await this.alertsRepository.findOne({
      where: { id },
    });

    if (!alert) {
      throw new NotFoundException(`Alert ${id} not found`);
    }

    return alert;
  }

  async create(data: Partial<Alert>): Promise<Alert> {
    const alert = this.alertsRepository.create(data);
    return this.alertsRepository.save(alert);
  }

  async update(id: number, data: Partial<Alert>): Promise<Alert> {
    const alert = await this.findOne(id);
    Object.assign(alert, data);
    return this.alertsRepository.save(alert);
  }

  async remove(id: number): Promise<void> {
    const alert = await this.findOne(id);
    await this.alertsRepository.remove(alert);
  }
}
