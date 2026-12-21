import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsEnum,
  IsInt,
  IsMongoId,
  IsString,
  Length,
  Min,
} from 'class-validator';
import { TagAula } from '../Schema/aula.schema.js';

export class CreateAulaDto {
  @ApiProperty({ example: 'Copacabana - Muay Thai', minLength: 3, maxLength: 150 })
  @IsString()
  @Length(3, 150)
  nome: string;

  @ApiProperty({ example: '2027-01-15T18:00:00-03:00' })
  @IsDateString({}, { message: 'Informe uma data válida.' })
  data: string;

  @ApiProperty({ example: '507f191e810c19729de860ea', description: 'ID de um usuário do tipo instrutor' })
  @IsMongoId({ message: 'O instrutor deve ser um ID válido.' })
  instrutor: string;

  @ApiProperty({ example: '507f1f77bcf86cd799439012' })
  @IsMongoId({ message: 'A academia deve ser um ID válido.' })
  academia: string;

  @ApiProperty({ example: 25, minimum: 1 })
  @IsInt()
  @Min(1)
  maxAlunos: number;

  @ApiProperty({ enum: TagAula, isArray: true, example: ['adulto', 'defesaPessoal', 'gratuita'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(TagAula, { each: true })
  tags: TagAula[];
}
