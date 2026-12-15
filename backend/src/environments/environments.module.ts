import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Environment } from './entities/environment.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Environment])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class EnvironmentsModule {}