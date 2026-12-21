
import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

import { Usuario, PerfilUsuario } from '../models/item-usuarios';

type UsuarioSessao = Omit<Usuario, 'senha'>;

@Injectable({
    providedIn: 'root'
})

export class AuthService {

    private platformId = inject(PLATFORM_ID);

    private readonly chaveUsuario = 'minha-loja-usuario';
    private readonly chaveToken = 'minha-loja-token';
    private readonly chaveUsuarios = 'minha-loja-usuarios';

   
    private readonly codigosPerfil = {
        funcionario: 'FUN2026',
        gestor: 'GES2026'
    };

    
    private usuario = signal<UsuarioSessao | null>(
        this.carregarUsuarioSalvo()
    );

    private tokenJwt = signal<string | null>(
        this.carregarTokenSalvo()
    );

    usuarioAtual = computed(() => this.usuario());

    estaLogado = computed(() =>
        this.usuario() !== null && this.tokenJwt() !== null
    );

    token = computed(() => this.tokenJwt());

    
    ehCliente = computed(() =>
        this.usuario()?.perfil === 'cliente'
    );

    ehFuncionario = computed(() =>
        this.usuario()?.perfil === 'funcionario'
    );

    ehGestor = computed(() =>
        this.usuario()?.perfil === 'gestor'
    );

    
    modoAdmin = computed(() => this.ehGestor());

    validarCodigo(
        perfil: PerfilUsuario,
        codigo: string
    ): boolean {

        if (perfil === 'cliente') {
            return true;
        }

        return this.codigosPerfil[perfil] === codigo;
    }

    cadastrar(
        nome: string,
        email: string,
        senha: string,
        perfil: PerfilUsuario,
        codigo: string = ''
    ): boolean {

        if (!this.estaNoNavegador()) {
            return false;
        }

        nome = nome.trim();
        email = email.trim().toLowerCase();

        if (!nome || !email || !senha) {
            return false;
        }

        if (!this.validarCodigo(perfil, codigo)) {
            return false;
        }

        const usuarios = this.carregarUsuarios();

        const emailExiste = usuarios.some(
            usuario => usuario.email.toLowerCase() === email
        );

        if (emailExiste) {
            return false;
        }

        const novoUsuario: Usuario = {
            nome,
            email,
            senha,
            perfil,
            assinante: false
        };

        usuarios.push(novoUsuario);

        this.salvarUsuarios(usuarios);

        return true;
    }

    login(email: string, senha: string): boolean {

        if (!this.estaNoNavegador() || !email || !senha) {
            return false;
        }

        email = email.trim().toLowerCase();

        const usuarios = this.carregarUsuarios();

        const usuarioEncontrado = usuarios.find(
            usuario =>
                usuario.email.toLowerCase() === email &&
                usuario.senha === senha
        );

        if (!usuarioEncontrado) {
            return false;
        }

        const { senha: senhaArmazenada, ...dadosUsuario } =
            usuarioEncontrado;

        const tokenSimulado =
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' +
            'eyJzdWIiOiJhbHVub0B0ZXN0ZS5jb20ifQ.' +
            'assinatura-simulada';

        this.usuario.set(dadosUsuario);
        this.tokenJwt.set(tokenSimulado);

        this.salvarAutenticacao(dadosUsuario, tokenSimulado);

        return true;
    }

    logout() {

        this.usuario.set(null);
        this.tokenJwt.set(null);

        this.limparAutenticacaoSalva();
    }


    obterToken(): string | null {
        return this.tokenJwt();
    }

    obterPerfil(): PerfilUsuario | null {
        return this.usuario()?.perfil ?? null;
    }

    obterAssinatura(): boolean {
        return this.usuario()?.assinante ?? false;
    }

    validarAssinatura(): void {

        const usuarioAtual = this.usuario();

        if (!usuarioAtual) {
            return;
        }

        const usuarioAtualizado: UsuarioSessao = {
            ...usuarioAtual,
            assinante: true
        };

        this.usuario.set(usuarioAtualizado);

        this.salvarAutenticacao(
            usuarioAtualizado,
            this.tokenJwt() ?? ''
        );

        const usuarios = this.carregarUsuarios();

        const indice = usuarios.findIndex(
            usuario => usuario.email === usuarioAtual.email
        );

        if (indice !== -1) {
            usuarios[indice] = {
                ...usuarios[indice],
                assinante: true
            };

            this.salvarUsuarios(usuarios);
        }
    }


    private carregarUsuarios(): Usuario[] {

        if (!this.estaNoNavegador()) {
            return [];
        }

        const dadosSalvos = localStorage.getItem(this.chaveUsuarios);

        if (!dadosSalvos) {
            return [];
        }

        try {
            const usuarios: unknown = JSON.parse(dadosSalvos);

            return Array.isArray(usuarios) ? usuarios as Usuario[] : [];

        } catch {
            return [];
        }
    }

    private salvarUsuarios(usuarios: Usuario[]) {

        if (!this.estaNoNavegador()) {
            return;
        }

        localStorage.setItem(
            this.chaveUsuarios,
            JSON.stringify(usuarios)
        );
    }


    private estaNoNavegador(): boolean {
        return isPlatformBrowser(this.platformId);
    }

    private carregarUsuarioSalvo(): UsuarioSessao | null {

        if (!this.estaNoNavegador()) {
            return null;
        }

        const dadosSalvos = localStorage.getItem(this.chaveUsuario);

        if (!dadosSalvos) {
            return null;
        }

        try {
            const usuario = JSON.parse(dadosSalvos) as UsuarioSessao;

            if (
                !usuario.email ||
                !['cliente', 'funcionario', 'gestor'].includes(usuario.perfil)
            ) {
                return null;
            }

            return usuario;

        } catch {
            return null;
        }
    }

    private carregarTokenSalvo(): string | null {

        if (!this.estaNoNavegador()) {
            return null;
        }

        return localStorage.getItem(this.chaveToken);
    }

    private salvarAutenticacao(
        usuario: UsuarioSessao,
        token: string
    ) {

        if (!this.estaNoNavegador()) {
            return;
        }

        localStorage.setItem(
            this.chaveUsuario,
            JSON.stringify(usuario)
        );

        localStorage.setItem(this.chaveToken, token);
    }

    private limparAutenticacaoSalva() {

        if (!this.estaNoNavegador()) {
            return;
        }

        localStorage.removeItem(this.chaveUsuario);
        localStorage.removeItem(this.chaveToken);
    }
}