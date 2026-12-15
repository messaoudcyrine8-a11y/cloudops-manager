import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Metric } from './entities/metric.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Metric])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class MonitoringModule {}