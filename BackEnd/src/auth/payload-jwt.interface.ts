import type { Request } from 'express';
import type { TipoUsuario } from '../usuarios/Schema/usuario.schema.js';

// Dados guardados dentro do token JWT
export interface PayloadJwt {
  sub: string;
  email: string;
  tipo: TipoUsuario;
}

// Requisição depois de passar pelo AuthGuard, com o usuário logado
export interface RequestComUsuario extends Request {
  usuario: PayloadJwt;
}
