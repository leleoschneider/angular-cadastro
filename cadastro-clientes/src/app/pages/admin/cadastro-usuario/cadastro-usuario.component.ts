import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { UsuariosService } from '../../../services/usuarios/usuarios.service';


@Component({
  selector: 'app-cadastro-usuario',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSnackBarModule,
  ],
  templateUrl: './cadastro-usuario.component.html',
  styleUrl: './cadastro-usuario.component.css'
})
export class CadastroUsuarioComponent implements OnInit {
  nome: string = '';
  email: string = '';
  idade: number = 18;
  sexo: string = '';
  senha: string = '';
  confSenha: string = '';

  textoBotao: string = '';
  textoBotaoLimpar: string = ''; 
  classeBotao: string = '';
  isCadastro: boolean = false;
  usuario: any = undefined;
  
  private readonly userService = inject(UsuariosService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  constructor() {
    this.usuario = this.userService.getUsuarioTemporario();
    this.isCadastro = this.usuario === undefined;
  }

  ngOnInit(): void {
    this.textoBotao = this.isCadastro ? 'Salvar' : 'Atualizar';
    this.textoBotaoLimpar = this.isCadastro ? 'Limpar' : 'Cancelar'; 
    this.classeBotao = this.isCadastro ? 'salvar' : 'atualizar';

    if (!this.isCadastro) {
      this.preencherFormulario(this.usuario);
    }
  }

  async salvar() {
    const dadosForm = {
      nome: this.nome,
      email: this.email,
      idade: this.idade,
      sexo: this.sexo,
      senha: this.senha,
    };

    try {
      if (this.isCadastro) {
        await this.userService.inserir(dadosForm);
        this.abrirSnackBar('Usuário cadastrado com sucesso!');
        this.limpar();
        this.router.navigateByUrl('/admin/filtra-usuarios');
      } else {
        const usuarioAtualizado = { id: this.usuario.id, ...dadosForm };
        await this.userService.atualizar(usuarioAtualizado);
        this.abrirSnackBar('Usuário atualizado com sucesso!');
        this.router.navigateByUrl('/admin/filtra-usuarios');
      }
    } catch (error) {
      console.error("Erro ao salvar o usuário:", error);
      this.abrirSnackBar('Ocorreu um erro. Tente novamente.');
    }
  }

  abrirSnackBar(mensagem: string) {
    this.snackBar.open(mensagem, 'Fechar', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }

  limpar() {
    if (this.isCadastro) {
      this.nome = '';
      this.email = '';
      this.idade = 18;
      this.sexo = '';
      this.senha = '';
      this.confSenha = '';
    } else {
      this.router.navigateByUrl('/admin/filtra-usuarios');
    }
  }

  preencherFormulario(usuario: any) {
    this.nome = usuario.nome;
    this.email = usuario.email;
    this.idade = usuario.idade;
    this.sexo = usuario.sexo;
    this.senha = usuario.senha;
    this.confSenha = usuario.senha;
  }
}