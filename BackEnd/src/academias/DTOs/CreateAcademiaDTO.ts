import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
  Length,
  Matches,
} from 'class-validator';

// Classes usadas só para o Swagger mostrar o formato dos objetos.
// A validação dos campos internos é feita pelo Schema do Mongoose.
class EnderecoDto {
  @ApiProperty({ example: '22070011' })
  cep: string;

  @ApiProperty({ example: 'Avenida Nossa Senhora de Copacabana' })
  logradouro: string;

  @ApiProperty({ example: '1000' })
  numero: string;

  @ApiPropertyOptional({ example: 'Loja A' })
  complemento?: string;

  @ApiProperty({ example: 'Copacabana' })
  bairro: string;

  @ApiProperty({ example: 'Rio de Janeiro' })
  cidade: string;

  @ApiProperty({ example: 'RJ' })
  estado: string;
}

class HorarioDto {
  @ApiProperty({ example: '06:00' })
  abertura: string;

  @ApiProperty({ example: '22:00' })
  fechamento: string;
}

class FuncionamentoDto {
  @ApiProperty({ type: HorarioDto })
  diasUteis: HorarioDto;

  @ApiPropertyOptional({ type: HorarioDto })
  sabado?: HorarioDto;

  @ApiPropertyOptional({ type: HorarioDto })
  domingo?: HorarioDto;

  @ApiPropertyOptional({ type: HorarioDto })
  feriados?: HorarioDto;
}

export class CreateAcademiaDto {
  @ApiProperty({ example: 'Academia Copacabana', minLength: 3, maxLength: 100 })
  @IsString()
  @Length(3, 100)
  nome: string;

  @ApiProperty({ type: EnderecoDto })
  @IsObject()
  endereco: EnderecoDto;

  @ApiProperty({ example: '21999998888', description: 'Telefone com DDD, somente números' })
  @Matches(/^\d{10,11}$/, {
    message: 'O contato deve ter de 10 a 11 dígitos numéricos (com DDD).',
  })
  contato: string;

  @ApiPropertyOptional({ example: ['https://exemplo.com/academia1.jpg'] })
  @IsOptional()
  @IsArray()
  @IsUrl({}, { each: true, message: 'Cada imagem deve ser uma URL válida.' })
  imagens?: string[];

  @ApiProperty({ type: FuncionamentoDto })
  @IsObject()
  funcionamento: FuncionamentoDto;
}
