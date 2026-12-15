import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import type { Server } from '../../servers/entities/server.entity.js';

@Entity('metrics')
export class Metric {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'double precision' })
  cpuUsage!: number;

  @Column({ type: 'double precision' })
  ramUsage!: number;

  @Column({ default: true })
  isUp!: boolean;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  timestamp!: Date;

  @ManyToOne('Server', 'metrics', {
    onDelete: 'CASCADE',
  })
  server!: Server;
}