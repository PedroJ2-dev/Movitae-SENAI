import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

@Schema({ _id: false })
export class Endereco {
  @Prop({ required: true, match: /^\d{8}$/ })
  cep: string;

  @Prop({ required: true, trim: true })
  logradouro: string;

  @Prop({ required: true, trim: true })
  numero: string;

  @Prop({ trim: true })
  complemento?: string;

  @Prop({ required: true, trim: true })
  bairro: string;

  @Prop({ required: true, trim: true })
  cidade: string;

  @Prop({ required: true, uppercase: true, match: /^[A-Z]{2}$/ })
  estado: string;
}
export const EnderecoSchema = SchemaFactory.createForClass(Endereco);

@Schema({ _id: false })
export class Horario {
  @Prop({ required: true, match: HORA })
  abertura: string;

  @Prop({ required: true, match: HORA })
  fechamento: string;
}
export const HorarioSchema = SchemaFactory.createForClass(Horario);

// Dias sem horário informado (sábado, domingo, feriados) são considerados fechados
@Schema({ _id: false })
export class Funcionamento {
  @Prop({ type: HorarioSchema, required: true })
  diasUteis: Horario;

  @Prop({ type: HorarioSchema })
  sabado?: Horario;

  @Prop({ type: HorarioSchema })
  domingo?: Horario;

  @Prop({ type: HorarioSchema })
  feriados?: Horario;
}
export const FuncionamentoSchema = SchemaFactory.createForClass(Funcionamento);

export type AcademiaDocument = HydratedDocument<Academia>;

@Schema({ versionKey: false })
export class Academia {
  @Prop({ required: true, trim: true, minlength: 3, maxlength: 100 })
  nome: string;

  @Prop({ type: EnderecoSchema, required: true })
  endereco: Endereco;

  @Prop({ required: true, match: /^\d{10,11}$/ })
  contato: string;

  @Prop({ type: [String], default: [] })
  imagens: string[];

  @Prop({ type: FuncionamentoSchema, required: true })
  funcionamento: Funcionamento;
}

export const AcademiaSchema = SchemaFactory.createForClass(Academia);
