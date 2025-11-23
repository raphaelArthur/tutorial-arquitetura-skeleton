import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FrameworkModule } from './framework/framework.module';
import { GatewaysModule } from './gateways/gateways.module';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { TutorialModule } from './domains/tutorial/tutorial.module';
import { getDatabaseConfig } from './framework/config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: getDatabaseConfig,
      inject: [ConfigService],
    }),
    FrameworkModule,
    InfrastructureModule,
    GatewaysModule,

    // ============================================================
    // 📚 MÓDULO TUTORIAL
    // ============================================================
    // Este é um módulo completo de exemplo para ensinar a arquitetura.
    // Use-o como referência para criar novos módulos!
    //
    // Para criar um novo módulo, siga os 10 passos do tutorial:
    // Ver: src/domains/tutorial/README.md
    // ============================================================
    TutorialModule,
  ],
})
export class AppModule {}
