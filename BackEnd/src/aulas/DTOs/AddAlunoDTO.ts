import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId } from 'class-validator';

export class AddAlunoDto {
  @ApiProperty({ example: '507f191e810c19729de860eb' })
  @IsMongoId({ message: 'O aluno deve ser um ID válido.' })
  alunoId: string;
}
