import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { UsuariosService } from '../usuarios/usuarios.service.js';
import { LoginDto } from './DTOs/LoginDTO.js';
import { PayloadJwt } from './payload-jwt.interface.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const usuario = await this.usuariosService.findByEmailComSenha(dto.email);

    // Mesma mensagem para e-mail inexistente e senha errada, para não revelar quais e-mails estão cadastrados
    if (!usuario || !(await bcrypt.compare(dto.senha, usuario.senha)))
      throw new UnauthorizedException('E-mail ou senha inválidos.');

    const payload: PayloadJwt = {
      sub: usuario.id,
      email: usuario.email,
      tipo: usuario.tipo,
    };
    return { access_token: await this.jwtService.signAsync(payload) };
  }

  profile(id: string) {
    return this.usuariosService.findOne(id);
  }
}
