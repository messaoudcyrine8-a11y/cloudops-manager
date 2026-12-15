import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Team } from './entities/team.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Team])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class TeamsModule {}