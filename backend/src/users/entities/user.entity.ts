import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
} from 'typeorm';

import { Role } from './role.enum.js';
import type { Team } from '../../teams/entities/team.entity.ts';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column()
  fullName!: string;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.VIEWER,
  })
  role!: Role;

  @ManyToOne('Team', 'members', {
    nullable: true,
    onDelete: 'SET NULL',
  })
  team!: Team | null;
}