import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Alert } from './entities/alert.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Alert])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class AlertsModule {}