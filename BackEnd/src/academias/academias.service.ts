import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter } from 'mongoose';
import { CreateAcademiaDto } from './DTOs/CreateAcademiaDTO.js';
import { FilterAcademiaDto } from './DTOs/FilterAcademiaDTO.js';
import { UpdateAcademiaDto } from './DTOs/UpdateAcademiaDTO.js';
import { Academia } from './Schema/academia.schema.js';

@Injectable()
export class AcademiasService {
  constructor(
    @InjectModel(Academia.name) private readonly academiaModel: Model<Academia>,
  ) {}

  findAll(filtro: FilterAcademiaDto) {
    const query: QueryFilter<Academia> = {};
    if (filtro.nome) query.nome = { $regex: filtro.nome, $options: 'i' };
    // Cidade e bairro ficam dentro do objeto endereco, por isso o caminho com ponto
    if (filtro.cidade) query['endereco.cidade'] = { $regex: filtro.cidade, $options: 'i' };
    if (filtro.bairro) query['endereco.bairro'] = { $regex: filtro.bairro, $options: 'i' };

    return this.academiaModel.find(query).exec();
  }

  async findOne(id: string) {
    const academia = await this.academiaModel.findById(id).exec();
    if (!academia) throw new NotFoundException('Academia não encontrada.');
    return academia;
  }

  create(dto: CreateAcademiaDto) {
    return this.academiaModel.create(dto);
  }

  async update(id: string, dto: UpdateAcademiaDto) {
    const academia = await this.academiaModel
      .findByIdAndUpdate(id, dto, { returnDocument: 'after', runValidators: true })
      .exec();
    if (!academia) throw new NotFoundException('Academia não encontrada.');
    return academia;
  }

  async deleteById(id: string) {
    const academia = await this.academiaModel.findByIdAndDelete(id).exec();
    if (!academia) throw new NotFoundException('Academia não encontrada.');
    return academia;
  }
}
