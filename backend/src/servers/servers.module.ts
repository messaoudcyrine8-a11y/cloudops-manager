import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Server } from './entities/server.entity.js';
import { ServersService } from './servers.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Server])],
  providers: [ServersService],
  controllers: [],
  exports: [ServersService],
})
export class ServersModule {}