
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthFacade } from '../../../core/Facade/auth.facade';
import { PerfilUsuario } from '../../../core/models/item-usuarios';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
    selector: 'app-cadastro',
    imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        RouterLink
    ],
    templateUrl: './cadastro.html',
    styleUrl: './cadastro.scss',
})
export class Cadastro {

    private authFacade = inject(AuthFacade);
    private router = inject(Router);

    erroCadastro = signal('');
    sucessoCadastro = signal(false);

    formulario = new FormGroup({
        nome: new FormControl('', [
            Validators.required,
            Validators.minLength(3)
        ]),

        email: new FormControl('', [
            Validators.required,
            Validators.email
        ]),

        senha: new FormControl('', [
            Validators.required,
            Validators.minLength(6)
        ]),

        confirmarSenha: new FormControl('', [
            Validators.required
        ]),

        perfil: new FormControl<PerfilUsuario>('cliente', [
            Validators.required
        ]),

        codigo: new FormControl('')
    });

    get perfilSelecionado(): PerfilUsuario {
        return this.formulario.controls.perfil.value ?? 'cliente';
    }

    get precisaCodigo(): boolean {
        return this.perfilSelecionado !== 'cliente';
    }

    get codigoAutorizado(): boolean | null {

        if (!this.precisaCodigo) {
            return null;
        }

        const codigo = this.formulario.controls.codigo.value ?? '';

        if (!codigo) {
            return null;
        }

        return this.authFacade.validarCodigo(
            this.perfilSelecionado,
            codigo
        );
    }

    cadastrar() {

        this.erroCadastro.set('');
        this.sucessoCadastro.set(false);

        if (this.formulario.invalid) {
            this.formulario.markAllAsTouched();
            return;
        }

        const dados = this.formulario.getRawValue();

        if (dados.senha !== dados.confirmarSenha) {
            this.erroCadastro.set('As senhas não coincidem.');
            return;
        }

        const codigo = dados.codigo ?? '';

        if (
            this.precisaCodigo &&
            !this.authFacade.validarCodigo(
                dados.perfil!,
                codigo
            )
        ) {
            this.erroCadastro.set('Código de autorização inválido.');
            return;
        }

        const cadastroRealizado = this.authFacade.cadastrar(
            dados.nome!,
            dados.email!,
            dados.senha!,
            dados.perfil!,
            codigo
        );

        if (!cadastroRealizado) {
            this.erroCadastro.set(
                'Não foi possível realizar o cadastro. Verifique se o e-mail já está registrado.'
            );
            return;
        }

        this.sucessoCadastro.set(true);

        this.formulario.reset({
            nome: '',
            email: '',
            senha: '',
            confirmarSenha: '',
            perfil: 'cliente',
            codigo: ''
        });

        setTimeout(() => {
            this.router.navigateByUrl('/login');
        }, 2000);
    }
}
