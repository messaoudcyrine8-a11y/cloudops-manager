
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Server } from './entities/server.entity.js';

@Injectable()
export class ServersService {
  constructor(
    @InjectRepository(Server)
    private readonly serversRepository: Repository<Server>,
  ) {}

  async findAll(): Promise<Server[]> {
    return this.serversRepository.find();
  }

  async findOne(id: number): Promise<Server> {
    const server = await this.serversRepository.findOne({
      where: { id },
    });

    if (!server) {
      throw new NotFoundException(`Server ${id} not found`);
    }

    return server;
  }

  async create(data: Partial<Server>): Promise<Server> {
    const server = this.serversRepository.create(data);
    return this.serversRepository.save(server);
  }

  async update(id: number, data: Partial<Server>): Promise<Server> {
    const server = await this.findOne(id);
    Object.assign(server, data);
    return this.serversRepository.save(server);
  }

  async remove(id: number): Promise<void> {
    const server = await this.findOne(id);
    await this.serversRepository.remove(server);
  }
}
