import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import type { Server } from '../../servers/entities/server.entity.js';
import type { Environment } from '../../environments/entities/environment.entity.js';

@Entity('applications')
export class Application {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  version!: string;

  @Column()
  status!: string;

  @ManyToOne('Server', 'applications', {
    onDelete: 'CASCADE',
  })
  server!: Server;

  @ManyToOne('Environment', {
    nullable: true,
    onDelete: 'SET NULL',
  })
  environment!: Environment | null;
}