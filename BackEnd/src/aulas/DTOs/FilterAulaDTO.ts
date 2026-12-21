import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsMongoId, IsOptional, IsString } from 'class-validator';
import { TagAula } from '../Schema/aula.schema.js';

export class FilterAulaDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiPropertyOptional({ example: '2027-01-15', description: 'Aulas do dia informado' })
  @IsOptional()
  @IsDateString()
  data?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsMongoId()
  academia?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsMongoId()
  instrutor?: string;

  @ApiPropertyOptional({ enum: TagAula })
  @IsOptional()
  @IsEnum(TagAula)
  tag?: TagAula;
}
