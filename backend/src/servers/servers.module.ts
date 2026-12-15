import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Server } from './entities/server.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Server])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class ServersModule {}