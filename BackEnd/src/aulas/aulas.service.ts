import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter } from 'mongoose';
import { Academia } from '../academias/Schema/academia.schema.js';
import { PayloadJwt } from '../auth/payload-jwt.interface.js';
import { TipoUsuario, Usuario } from '../usuarios/Schema/usuario.schema.js';
import { AddAlunoDto } from './DTOs/AddAlunoDTO.js';
import { CreateAulaDto } from './DTOs/CreateAulaDTO.js';
import { FilterAulaDto } from './DTOs/FilterAulaDTO.js';
import { UpdateAulaDto } from './DTOs/UpdateAulaDTO.js';
import { Aula, TagAula } from './Schema/aula.schema.js';

@Injectable()
export class AulasService {
  constructor(
    @InjectModel(Aula.name) private readonly aulaModel: Model<Aula>,
    @InjectModel(Usuario.name) private readonly usuarioModel: Model<Usuario>,
    @InjectModel(Academia.name) private readonly academiaModel: Model<Academia>,
  ) {}

  findAll(filtro: FilterAulaDto) {
    const query: QueryFilter<Aula> = {};
    if (filtro.nome) query.nome = { $regex: filtro.nome, $options: 'i' };
    if (filtro.academia) query.academia = filtro.academia;
    if (filtro.instrutor) query.instrutor = filtro.instrutor;
    if (filtro.tag) query.tags = filtro.tag;

    // Busca as aulas do dia inteiro, no horário de Brasília
    if (filtro.data) {
      const dia = filtro.data.substring(0, 10);
      query.data = {
        $gte: new Date(`${dia}T00:00:00-03:00`),
        $lte: new Date(`${dia}T23:59:59-03:00`),
      };
    }

    // populate troca o ID pelos dados do documento referenciado, trazendo só os campos escolhidos
    return this.aulaModel
      .find(query)
      .populate('instrutor', 'nome email')
      .populate('academia', 'nome endereco')
      .populate('alunos', 'nome')
      .exec();
  }

  async findOne(id: string) {
    const aula = await this.aulaModel
      .findById(id)
      .populate('instrutor', 'nome email')
      .populate('academia', 'nome endereco')
      .populate('alunos', 'nome')
      .exec();
    if (!aula) throw new NotFoundException('Aula não encontrada.');
    return aula;
  }

  async create(dto: CreateAulaDto, usuario: PayloadJwt) {
    if (usuario.tipo === TipoUsuario.INSTRUTOR && dto.instrutor !== usuario.sub)
      throw new ForbiddenException('Instrutores só podem cadastrar aulas para si mesmos.');
    if (new Date(dto.data) <= new Date())
      throw new BadRequestException('A aula deve ser marcada para uma data futura.');

    await this.verificarInstrutor(dto.instrutor);
    await this.verificarAcademia(dto.academia);

    const aula = await this.aulaModel.create(dto);
    return this.findOne(aula.id);
  }

  async update(id: string, dto: UpdateAulaDto, usuario: PayloadJwt) {
    const aula = await this.aulaModel.findById(id).exec();
    if (!aula) throw new NotFoundException('Aula não encontrada.');

    // Instrutor só altera as próprias aulas e não pode passá-las para outro instrutor
    if (usuario.tipo === TipoUsuario.INSTRUTOR) {
      if (aula.instrutor.toString() !== usuario.sub)
        throw new ForbiddenException('Você só pode alterar as suas próprias aulas.');
      if (dto.instrutor && dto.instrutor !== usuario.sub)
        throw new ForbiddenException('Somente um gestor pode trocar o instrutor da aula.');
    }

    if (dto.instrutor) await this.verificarInstrutor(dto.instrutor);
    if (dto.academia) await this.verificarAcademia(dto.academia);
    if (dto.maxAlunos && dto.maxAlunos < aula.alunos.length)
      throw new BadRequestException('maxAlunos não pode ser menor que o número de alunos inscritos.');

    await this.aulaModel.findByIdAndUpdate(id, dto, { runValidators: true }).exec();
    return this.findOne(id);
  }

  async addAluno(id: string, dto: AddAlunoDto, usuario: PayloadJwt) {
    if (usuario.tipo === TipoUsuario.CLIENTE && dto.alunoId !== usuario.sub)
      throw new ForbiddenException('Você só pode inscrever a si mesmo.');

    const aluno = await this.usuarioModel.findById(dto.alunoId).exec();
    if (!aluno) throw new NotFoundException('Aluno não encontrado.');

    const aula = await this.aulaModel.findById(id).exec();
    if (!aula) throw new NotFoundException('Aula não encontrada.');
    if (aula.data <= new Date())
      throw new BadRequestException('Esta aula já aconteceu.');
    if (aula.alunos.some((alunoId) => alunoId.toString() === dto.alunoId))
      throw new ConflictException('Este aluno já está inscrito na aula.');
    // Só aulas gratuitas aceitam quem não é assinante; a assinatura é conferida no cadastro do aluno, não no token
    if (!aula.tags.includes(TagAula.GRATUITA) && !aluno.assinante)
      throw new ForbiddenException('Esta aula é exclusiva para assinantes.');
    if (aula.alunos.length >= aula.maxAlunos)
      throw new ConflictException('Não há vagas disponíveis nesta aula.');

    aula.alunos.push(aluno._id);
    await aula.save();
    return this.findOne(id);
  }

  async removeAluno(id: string, alunoId: string, usuario: PayloadJwt) {
    if (usuario.tipo === TipoUsuario.CLIENTE && alunoId !== usuario.sub)
      throw new ForbiddenException('Você só pode cancelar a sua própria inscrição.');

    const aula = await this.aulaModel.findById(id).exec();
    if (!aula) throw new NotFoundException('Aula não encontrada.');
    if (!aula.alunos.some((aluno) => aluno.toString() === alunoId))
      throw new NotFoundException('Este aluno não está inscrito na aula.');

    aula.alunos = aula.alunos.filter((aluno) => aluno.toString() !== alunoId);
    await aula.save();
    return this.findOne(id);
  }

  async deleteById(id: string, usuario: PayloadJwt) {
    const aula = await this.aulaModel.findById(id).exec();
    if (!aula) throw new NotFoundException('Aula não encontrada.');
    if (usuario.tipo === TipoUsuario.INSTRUTOR && aula.instrutor.toString() !== usuario.sub)
      throw new ForbiddenException('Você só pode remover as suas próprias aulas.');

    await aula.deleteOne();
    return aula;
  }

  private async verificarInstrutor(id: string) {
    const instrutor = await this.usuarioModel.findById(id).exec();
    if (!instrutor) throw new NotFoundException('Instrutor não encontrado.');
    if (instrutor.tipo !== TipoUsuario.INSTRUTOR)
      throw new BadRequestException('O usuário informado não é do tipo instrutor.');
  }

  private async verificarAcademia(id: string) {
    const academia = await this.academiaModel.findById(id).exec();
    if (!academia) throw new NotFoundException('Academia não encontrada.');
  }
}
