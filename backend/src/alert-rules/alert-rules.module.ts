import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlertRule } from './entities/alert-rule.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([AlertRule])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class AlertRulesModule {}