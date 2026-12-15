import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Alert } from './entities/alert.entity.js';
import { AlertsService } from './alerts.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Alert])],
  providers: [AlertsService],
  controllers: [],
  exports: [AlertsService],
})
export class AlertsModule {}