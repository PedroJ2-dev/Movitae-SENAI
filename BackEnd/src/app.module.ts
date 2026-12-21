import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsuariosModule } from './usuarios/usuarios.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AcademiasModule } from './academias/academias.module.js';
import { AulasModule } from './aulas/aulas.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import type { Connection } from 'mongoose';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('DATABASE_URL'),
        serverSelectionTimeoutMS: 3000,
        onConnectionCreate: (connection: Connection) => {
          connection.on('connected',() => {
            console.log('Mongoose conectado ao MongoDB com sucesso!');
          });
          connection.on('error',(error: Error) => {
            console.error('Erro na conexão do Mongoose: ',error.message);
          });
          connection.on('disconnected',() => {
            console.warn('Mongoose desconectado do MongoDB');
          });
          return connection;
        }
      }),
      inject: [ConfigService]
    }),
    UsuariosModule,
    AuthModule,
    AcademiasModule,
    AulasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
