import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  Length,
  Matches,
} from 'class-validator';
import { Genero, TipoUsuario } from '../Schema/usuario.schema.js';

export class CreateUsuarioDto {
  @ApiProperty({ example: 'Carlos Silva', minLength: 3, maxLength: 100 })
  @IsString()
  @Length(3, 100)
  nome: string;

  @ApiProperty({ example: 'carlos@gmail.com' })
  @IsEmail({}, { message: 'Informe um e-mail válido.' })
  email: string;

  @ApiProperty({ example: 'Carlos@123', minLength: 8, maxLength: 25 })
  @IsString()
  @Length(8, 25)
  // Exige ao menos uma letra minúscula, uma maiúscula, um número e um caractere especial
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).*$/, {
    message:
      'A senha deve conter letra maiúscula, minúscula, número e caractere especial.',
  })
  senha: string;

  @ApiProperty({ enum: Genero, example: Genero.MASCULINO })
  @IsEnum(Genero)
  genero: Genero;

  @ApiProperty({ example: '2000-05-15' })
  @IsDateString({}, { message: 'Informe uma data de nascimento válida.' })
  nascimento: string;

  @ApiPropertyOptional({ default: false, example: false })
  @IsOptional()
  @IsBoolean()
  assinante?: boolean;

  @ApiPropertyOptional({ enum: TipoUsuario, default: TipoUsuario.CLIENTE })
  @IsOptional()
  @IsEnum(TipoUsuario)
  tipo?: TipoUsuario;

  @ApiPropertyOptional({
    description: 'Obrigatório apenas para cadastrar gestor ou instrutor.',
  })
  @IsOptional()
  @IsString()
  codigoSeguranca?: string;
}
