import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';

import type { Project } from '../../projects/entities/project.entity.js';
import type { Application } from '../../applications/entities/application.entity.js';
import type { Metric } from '../../monitoring/entities/metric.entity.js';
import type { AlertRule } from '../../alert-rules/entities/alert-rule.entity.js';

@Entity('servers')
export class Server {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  provider!: string;

  @Column()
  region!: string;

  @Column()
  cpu!: number;

  @Column()
  ram!: number;

  @Column()
  storage!: number;

  @Column()
  ip!: string;

  @Column()
  status!: string;

  @ManyToOne('Project', 'servers', {
    nullable: true,
    onDelete: 'SET NULL',
  })
  project!: Project | null;

  @OneToMany('Application', 'server')
  applications!: Application[];

  @OneToMany('Metric', 'server')
  metrics!: Metric[];

  @OneToMany('AlertRule', 'server')
  alertRules!: AlertRule[];
}