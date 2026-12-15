import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';

import type { AlertRule } from '../../alert-rules/entities/alert-rule.entity.js';

@Entity('alerts')
export class Alert {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'text' })
  message!: string;

  @Column()
  severity!: string;

  @Column({ default: 'ACTIVE' })
  status!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne('AlertRule', 'alerts', {
    onDelete: 'CASCADE',
  })
  alertRule!: AlertRule;
}