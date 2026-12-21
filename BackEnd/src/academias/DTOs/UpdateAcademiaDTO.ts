import { PartialType } from '@nestjs/swagger';
import { CreateAcademiaDto } from './CreateAcademiaDTO.js';

export class UpdateAcademiaDto extends PartialType(CreateAcademiaDto) {}
