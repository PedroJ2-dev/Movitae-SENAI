
export type PerfilUsuario = 'cliente' | 'funcionario' | 'gestor';

export type Usuario = {
    nome: string;
    email: string;
    senha: string;
    perfil: PerfilUsuario;
    assinante: boolean;
};
