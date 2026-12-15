import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import { User } from './users/entities/user.entity.js';
import { Team } from './teams/entities/team.entity.js';
import { Project } from './projects/entities/project.entity.js';
import { Environment } from './environments/entities/environment.entity.js';
import { Server } from './servers/entities/server.entity.js';
import { Application } from './applications/entities/application.entity.js';
import { Metric } from './monitoring/entities/metric.entity.js';
import { AlertRule } from './alert-rules/entities/alert-rule.entity.js';
import { Alert } from './alerts/entities/alert.entity.js';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { TeamsModule } from './teams/teams.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { EnvironmentsModule } from './environments/environments.module.js';
import { ServersModule } from './servers/servers.module.js';
import { ApplicationsModule } from './applications/applications.module.js';
import { MonitoringModule } from './monitoring/monitoring.module.js';
import { AlertRulesModule } from './alert-rules/alert-rules.module.js';
import { AlertsModule } from './alerts/alerts.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      
      useFactory: (configService: ConfigService) => ({
        type: 'postgres' as const,

        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT', 5432),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),

        entities: [
          User,
          Team,
          Project,
          Environment,
          Server,
          Application,
          Metric,
          AlertRule,
          Alert,
        ],
        synchronize: true,
      }),
    }),

    AuthModule,

    UsersModule,

    TeamsModule,

    ProjectsModule,

    EnvironmentsModule,

    ServersModule,

    ApplicationsModule,

    MonitoringModule,

    AlertRulesModule,

    AlertsModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}