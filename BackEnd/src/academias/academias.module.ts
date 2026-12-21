import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AcademiasController } from './academias.controller.js';
import { AcademiasService } from './academias.service.js';
import { Academia, AcademiaSchema } from './Schema/academia.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Academia.name, schema: AcademiaSchema }]),
  ],
  controllers: [AcademiasController],
  providers: [AcademiasService],
})
export class AcademiasModule {}
