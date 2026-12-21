import {
  Body,
  Controller,
  Delete,
  ForbiddenException,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard.js';
import type { RequestComUsuario } from '../auth/payload-jwt.interface.js';
import { TipoUsuario } from '../usuarios/Schema/usuario.schema.js';
import { AulasService } from './aulas.service.js';
import { AddAlunoDto } from './DTOs/AddAlunoDTO.js';
import { CreateAulaDto } from './DTOs/CreateAulaDTO.js';
import { FilterAulaDto } from './DTOs/FilterAulaDTO.js';
import { UpdateAulaDto } from './DTOs/UpdateAulaDTO.js';

// Todas as rotas de aulas exigem login
@ApiTags('aulas')
@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('aulas')
export class AulasController {
  constructor(private readonly aulasService: AulasService) {}

  @Get()
  @ApiOperation({ summary: 'Lista as aulas' })
  findAll(@Query() filtro: FilterAulaDto) {
    return this.aulasService.findAll(filtro);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca uma aula' })
  findOne(@Param('id') id: string) {
    return this.aulasService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Cadastra uma aula (gestor ou instrutor)' })
  create(@Body() dto: CreateAulaDto, @Req() req: RequestComUsuario) {
    this.somenteGestorOuInstrutor(req);
    return this.aulasService.create(dto, req.usuario);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza uma aula (gestor ou instrutor responsável)' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateAulaDto,
    @Req() req: RequestComUsuario,
  ) {
    this.somenteGestorOuInstrutor(req);
    return this.aulasService.update(id, dto, req.usuario);
  }

  @Patch(':id/alunos')
  @ApiOperation({ summary: 'Inscreve um aluno na aula, se houver vaga' })
  addAluno(
    @Param('id') id: string,
    @Body() dto: AddAlunoDto,
    @Req() req: RequestComUsuario,
  ) {
    return this.aulasService.addAluno(id, dto, req.usuario);
  }

  @Delete(':id/alunos/:alunoId')
  @ApiOperation({ summary: 'Remove um aluno da aula' })
  removeAluno(
    @Param('id') id: string,
    @Param('alunoId') alunoId: string,
    @Req() req: RequestComUsuario,
  ) {
    return this.aulasService.removeAluno(id, alunoId, req.usuario);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove uma aula (gestor ou instrutor responsável)' })
  deleteById(@Param('id') id: string, @Req() req: RequestComUsuario) {
    this.somenteGestorOuInstrutor(req);
    return this.aulasService.deleteById(id, req.usuario);
  }

  private somenteGestorOuInstrutor(req: RequestComUsuario) {
    if (req.usuario.tipo === TipoUsuario.CLIENTE)
      throw new ForbiddenException('Somente gestores e instrutores podem gerenciar aulas.');
  }
}
