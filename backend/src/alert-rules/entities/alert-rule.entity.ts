import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import type { Server } from '../../servers/entities/server.entity.js';
import type { Alert } from '../../alerts/entities/alert.entity.js';

@Entity('alert_rules')
export class AlertRule {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  metricType!: string;

  @Column({ type: 'double precision' })
  threshold!: number;

  @Column()
  severity!: string;

  @ManyToOne('Server', 'alertRules', {
    onDelete: 'CASCADE',
  })
  server!: Server;

  @OneToMany('Alert', 'alertRule')
  alerts!: Alert[];
}