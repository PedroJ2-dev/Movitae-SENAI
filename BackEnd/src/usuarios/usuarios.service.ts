import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import bcrypt from 'bcryptjs';
import { Model, QueryFilter } from 'mongoose';
import { CreateUsuarioDto } from './DTOs/CreateUsuarioDTO.js';
import { FilterUsuarioDto } from './DTOs/FilterUsuarioDTO.js';
import { UpdateUsuarioDto } from './DTOs/UpdateUsuarioDTO.js';
import { TipoUsuario, Usuario } from './Schema/usuario.schema.js';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectModel(Usuario.name) private readonly usuarioModel: Model<Usuario>,
    private readonly configService: ConfigService,
  ) {}

  async create(dto: CreateUsuarioDto) {
    // Gestor e instrutor só podem ser cadastrados com o código de segurança da rede (.env)
    if (dto.tipo && dto.tipo !== TipoUsuario.CLIENTE) {
      const codigo = this.configService.get<string>('SECURITY_CODE');
      if (!codigo || dto.codigoSeguranca !== codigo)
        throw new ForbiddenException('Código de segurança inválido para este tipo de usuário.');
    }

    const usuario = await this.usuarioModel.create({
      nome: dto.nome,
      email: dto.email,
      senha: await bcrypt.hash(dto.senha, 10),
      genero: dto.genero,
      nascimento: dto.nascimento,
      assinante: dto.assinante,
      tipo: dto.tipo,
    });
    return this.findOne(usuario.id);
  }

  findAll(filtro: FilterUsuarioDto) {
    const query: QueryFilter<Usuario> = {};
    // $regex com 'i' busca por parte do texto, sem diferenciar maiúsculas de minúsculas
    if (filtro.nome) query.nome = { $regex: filtro.nome, $options: 'i' };
    if (filtro.email) query.email = { $regex: filtro.email, $options: 'i' };
    if (filtro.tipo) query.tipo = filtro.tipo;
    if (filtro.assinante) query.assinante = filtro.assinante === 'true';

    return this.usuarioModel.find(query).exec();
  }

  async findOne(id: string) {
    const usuario = await this.usuarioModel.findById(id).exec();
    if (!usuario) throw new NotFoundException('Usuário não encontrado.');
    return usuario;
  }

  // A senha tem select: false no Schema, então precisa ser pedida explicitamente no login
  findByEmailComSenha(email: string) {
    return this.usuarioModel
      .findOne({ email: email.toLowerCase() })
      .select('+senha')
      .exec();
  }

  async updateUsuario(id: string, dto: UpdateUsuarioDto) {
    if (dto.senha) dto.senha = await bcrypt.hash(dto.senha, 10);

    const usuario = await this.usuarioModel
      .findByIdAndUpdate(id, dto, { returnDocument: 'after', runValidators: true })
      .exec();
    if (!usuario) throw new NotFoundException('Usuário não encontrado.');
    return usuario;
  }

  async deleteById(id: string) {
    const usuario = await this.usuarioModel.findByIdAndDelete(id).exec();
    if (!usuario) throw new NotFoundException('Usuário não encontrado.');
    return usuario;
  }
}
