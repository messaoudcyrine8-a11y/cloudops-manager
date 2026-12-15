import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';

import type { User } from '../../users/entities/user.entity.js';
import type { Project } from '../../projects/entities/project.entity.ts';

@Entity('teams')
export class Team {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @OneToMany('User', 'team')
  members!: User[];

  @OneToMany('Project', 'team')
  projects!: Project[];
}