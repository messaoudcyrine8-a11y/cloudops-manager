
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AlertRule } from './entities/alert-rule.entity.js';

@Injectable()
export class AlertRulesService {
  constructor(
    @InjectRepository(AlertRule)
    private readonly alertRulesRepository: Repository<AlertRule>,
  ) {}

  async findAll(): Promise<AlertRule[]> {
    return this.alertRulesRepository.find();
  }

  async findOne(id: number): Promise<AlertRule> {
    const rule = await this.alertRulesRepository.findOne({
      where: { id },
    });

    if (!rule) {
      throw new NotFoundException(`Alert rule ${id} not found`);
    }

    return rule;
  }

  async create(data: Partial<AlertRule>): Promise<AlertRule> {
    const rule = this.alertRulesRepository.create(data);
    return this.alertRulesRepository.save(rule);
  }

  async update(
    id: number,
    data: Partial<AlertRule>,
  ): Promise<AlertRule> {
    const rule = await this.findOne(id);
    Object.assign(rule, data);
    return this.alertRulesRepository.save(rule);
  }

  async remove(id: number): Promise<void> {
    const rule = await this.findOne(id);
    await this.alertRulesRepository.remove(rule);
  }
}
