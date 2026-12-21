import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Length, Matches } from 'class-validator';

export class UpdateUsuarioDto {
  @ApiPropertyOptional({ example: 'Nova@1234', minLength: 8, maxLength: 25 })
  @IsOptional()
  @IsString()
  @Length(8, 25)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).*$/, {
    message:
      'A senha deve conter letra maiúscula, minúscula, número e caractere especial.',
  })
  senha?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  assinante?: boolean;
}
