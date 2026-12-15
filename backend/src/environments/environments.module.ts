import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Environment } from './entities/environment.entity.js';
import { EnvironmentsService } from './environments.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Environment])],
  providers: [EnvironmentsService],
  controllers: [],
  exports: [EnvironmentsService],
})
export class EnvironmentsModule {}