import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import type { Project } from '../../projects/entities/project.entity.js';

@Entity('environments')
export class Environment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  type!: string;

  @ManyToOne('Project', 'environments', {
    onDelete: 'CASCADE',
  })
  project!: Project;
}