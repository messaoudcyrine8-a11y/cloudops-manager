import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';

import type { Team } from '../../teams/entities/team.entity.js';
import type { Environment } from '../../environments/entities/environment.entity.ts';
import type { Server } from '../../servers/entities/server.entity.ts';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne('Team', 'projects', {
    nullable: true,
    onDelete: 'SET NULL',
  })
  team!: Team | null;

  @OneToMany('Environment', 'project')
  environments!: Environment[];

  @OneToMany('Server', 'project')
  servers!: Server[];
}