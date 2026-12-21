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
import { CreateUsuarioDto } from './DTOs/CreateUsuarioDTO.js';
import { FilterUsuarioDto } from './DTOs/FilterUsuarioDTO.js';
import { UpdateUsuarioDto } from './DTOs/UpdateUsuarioDTO.js';
import { TipoUsuario } from './Schema/usuario.schema.js';
import { UsuariosService } from './usuarios.service.js';

@ApiTags('usuarios')
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) { }

  @Get()
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Lista os usuários (somente gestor)' })
  findAll(@Query() filtro: FilterUsuarioDto, @Req() req: RequestComUsuario) {
    if (req.usuario.tipo !== TipoUsuario.GESTOR)
      throw new ForbiddenException('Somente gestores podem listar usuários.');
    return this.usuariosService.findAll(filtro);
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Busca um usuário (o próprio ou gestor)' })
  findOne(@Param('id') id: string, @Req() req: RequestComUsuario) {
    this.verificarAcesso(id, req);
    return this.usuariosService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Cadastra um novo usuário' })
  create(@Body() dto: CreateUsuarioDto) {
    return this.usuariosService.create(dto);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Atualiza senha ou assinatura (o próprio ou gestor)' })
  updateUsuario(
    @Param('id') id: string,
    @Body() dto: UpdateUsuarioDto,
    @Req() req: RequestComUsuario,
  ) {
    this.verificarAcesso(id, req);
    if(dto.assinante && req.usuario.tipo !== TipoUsuario.GESTOR)
      throw new ForbiddenException('Somente gestores podem atualizar o status de assinatura de outros usuários.');
    
    return this.usuariosService.updateUsuario(id, dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove um usuário (o próprio ou gestor)' })
  deleteById(@Param('id') id: string, @Req() req: RequestComUsuario) {
    this.verificarAcesso(id, req);
    return this.usuariosService.deleteById(id);
  }

  // Cliente e instrutor só mexem nos próprios dados; gestor mexe em qualquer usuário
  private verificarAcesso(id: string, req: RequestComUsuario) {
    if (req.usuario.tipo !== TipoUsuario.GESTOR && req.usuario.sub !== id)
      throw new ForbiddenException('Você só pode acessar os seus próprios dados.');
  }
}
