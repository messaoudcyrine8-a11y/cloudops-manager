import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlertRule } from './entities/alert-rule.entity.js';
import { AlertRulesService } from './alert-rules.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([AlertRule])],
  providers: [AlertRulesService],
  controllers: [],
  exports: [AlertRulesService],
})
export class AlertRulesModule {}