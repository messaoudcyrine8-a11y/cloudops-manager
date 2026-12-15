import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Metric } from './entities/metric.entity.js';
import { MonitoringService } from './monitoring.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Metric])],
  providers: [MonitoringService],
  controllers: [],
  exports: [MonitoringService],
})
export class MonitoringModule {}