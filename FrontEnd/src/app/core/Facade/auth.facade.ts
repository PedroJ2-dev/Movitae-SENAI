
import { Injectable, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { PerfilUsuario } from '../models/item-usuarios';

@Injectable({
    providedIn: 'root',
})

export class AuthFacade {

    private authService = inject(AuthService);

    usuarioAtual = this.authService.usuarioAtual;
    estaLogado = this.authService.estaLogado;

    ehCliente = this.authService.ehCliente;
    ehFuncionario = this.authService.ehFuncionario;
    ehGestor = this.authService.ehGestor;

    cadastrar(
        nome: string,
        email: string,
        senha: string,
        perfil: PerfilUsuario,
        codigo: string = ''
    ): boolean {
        return this.authService.cadastrar(
            nome,
            email,
            senha,
            perfil,
            codigo
        );
    }

    validarCodigo(
        perfil: PerfilUsuario,
        codigo: string
    ): boolean {
        return this.authService.validarCodigo(perfil, codigo);
    }

    logar(email: string, senha: string): boolean {
        return this.authService.login(email, senha);
    }

    logout() {
        this.authService.logout();
    }

    obterAssinatura() {
        return this.authService.obterAssinatura();
    }

    validarAssinatura() {
        this.authService.validarAssinatura();
    }

    obterToken() {
        return this.authService.obterToken();
    }

    obterPerfil() {
        return this.authService.obterPerfil();
    }
}
