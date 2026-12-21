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
import { AcademiasService } from './academias.service.js';
import { CreateAcademiaDto } from './DTOs/CreateAcademiaDTO.js';
import { FilterAcademiaDto } from './DTOs/FilterAcademiaDTO.js';
import { UpdateAcademiaDto } from './DTOs/UpdateAcademiaDTO.js';

@ApiTags('academias')
@Controller('academias')
export class AcademiasController {
  constructor(private readonly academiasService: AcademiasService) {}

  @Get()
  @ApiOperation({ summary: 'Lista as academias da rede' })
  findAll(@Query() filtro: FilterAcademiaDto) {
    return this.academiasService.findAll(filtro);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca uma academia' })
  findOne(@Param('id') id: string) {
    return this.academiasService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cadastra uma nova unidade (somente gestor)' })
  create(@Body() dto: CreateAcademiaDto, @Req() req: RequestComUsuario) {
    this.somenteGestor(req);
    return this.academiasService.create(dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualiza uma academia (somente gestor)' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateAcademiaDto,
    @Req() req: RequestComUsuario,
  ) {
    this.somenteGestor(req);
    return this.academiasService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove uma academia (somente gestor)' })
  deleteById(@Param('id') id: string, @Req() req: RequestComUsuario) {
    this.somenteGestor(req);
    return this.academiasService.deleteById(id);
  }

  private somenteGestor(req: RequestComUsuario) {
    if (req.usuario.tipo !== TipoUsuario.GESTOR)
      throw new ForbiddenException('Somente gestores podem alterar academias.');
  }
}
