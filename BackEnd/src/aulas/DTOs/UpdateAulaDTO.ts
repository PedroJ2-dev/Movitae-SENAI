import { PartialType } from '@nestjs/swagger';
import { CreateAulaDto } from './CreateAulaDTO.js';

export class UpdateAulaDto extends PartialType(CreateAulaDto) {}
