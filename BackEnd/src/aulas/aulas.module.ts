import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Academia, AcademiaSchema } from '../academias/Schema/academia.schema.js';
import { Usuario, UsuarioSchema } from '../usuarios/Schema/usuario.schema.js';
import { AulasController } from './aulas.controller.js';
import { AulasService } from './aulas.service.js';
import { Aula, AulaSchema } from './Schema/aula.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Aula.name, schema: AulaSchema },
      { name: Usuario.name, schema: UsuarioSchema },
      { name: Academia.name, schema: AcademiaSchema },
    ]),
  ],
  controllers: [AulasController],
  providers: [AulasService],
})
export class AulasModule {}
