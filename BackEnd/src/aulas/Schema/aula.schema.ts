import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';

export enum TagAula {
  // Público-alvo
  INFANTIL = 'infantil',
  JUVENIL = 'juvenil',
  ADULTO = 'adulto',
  IDOSO = 'idoso',
  FEMININO = 'feminino',
  // Modalidade
  MUSCULACAO = 'musculacao',
  FUNCIONAL = 'funcional',
  LUTA = 'luta',
  DEFESA_PESSOAL = 'defesaPessoal',
  DANCA = 'danca',
  YOGA = 'yoga',
  PILATES = 'pilates',
  AEROBICO = 'aerobico',
  // Características (aulas sem a tag gratuita são exclusivas para assinantes)
  GRATUITA = 'gratuita',
  INICIANTE = 'iniciante',
  INTERMEDIARIO = 'intermediario',
  AVANCADO = 'avancado',
}

export type AulaDocument = HydratedDocument<Aula>;

@Schema({ versionKey: false })
export class Aula {
  @Prop({ required: true, trim: true, minlength: 3, maxlength: 150 })
  nome: string;

  @Prop({ required: true })
  data: Date;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Usuario', required: true })
  instrutor: Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Academia', required: true })
  academia: Types.ObjectId;

  @Prop({ type: [{ type: MongooseSchema.Types.ObjectId, ref: 'Usuario' }], default: [] })
  alunos: Types.ObjectId[];

  @Prop({
    required: true,
    min: 1,
    validate: { validator: Number.isInteger, message: 'maxAlunos deve ser um número inteiro.' },
  })
  maxAlunos: number;

  @Prop({
    type: [String],
    enum: Object.values(TagAula),
    required: true,
    validate: {
      validator: (tags: string[]) => tags.length >= 1,
      message: 'Informe ao menos uma tag.',
    },
  })
  tags: TagAula[];
}

export const AulaSchema = SchemaFactory.createForClass(Aula);
