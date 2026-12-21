import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export enum Genero {
  MASCULINO = 'masculino',
  FEMININO = 'feminino',
  NAO_INFORMOU = 'naoInformou',
}

export enum TipoUsuario {
  GESTOR = 'gestor',
  INSTRUTOR = 'instrutor',
  CLIENTE = 'cliente',
}

export type UsuarioDocument = HydratedDocument<Usuario>;

@Schema({ versionKey: false })
export class Usuario {
  @Prop({ required: true, trim: true, minlength: 3, maxlength: 100 })
  nome: string;

  @Prop({
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  })
  email: string;

  // select: false impede que o hash da senha volte nas consultas;
  // quando for necessário (login), é preciso pedir com .select('+senha')
  @Prop({ required: true, select: false })
  senha: string;

  @Prop({ type: String, required: true, enum: Object.values(Genero) })
  genero: Genero;

  @Prop({ required: true })
  nascimento: Date;

  @Prop({ required: true, default: false })
  assinante: boolean;

  @Prop({
    type: String,
    required: true,
    enum: Object.values(TipoUsuario),
    default: TipoUsuario.CLIENTE,
  })
  tipo: TipoUsuario;
}

export const UsuarioSchema = SchemaFactory.createForClass(Usuario);
