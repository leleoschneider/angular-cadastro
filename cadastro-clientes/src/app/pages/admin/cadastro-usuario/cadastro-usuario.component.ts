import { Component, inject, OnInit } from '@angular/core';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { UsuariosService } from '../../../services/usuarios/usuarios.service';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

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
  classeBotao: string = '';
  isCadastro: boolean | undefined = false;
  usuario: any = undefined;
  private readonly userService = inject(UsuariosService);
  private readonly router = inject(Router);

  constructor() {
    this.usuario = this.userService.getUsuarioTemporario();

    this.isCadastro = this.usuario === undefined;
  }

  ngOnInit(): void {
    this.textoBotao = this.isCadastro ? 'Salvar' : 'Atualizar';
    this.classeBotao = this.isCadastro ? 'salvar' : 'atualizar';

    if (!this.isCadastro) {
      this.preencherFormulario(this.usuario);
    }
  }

  async cadastrar() {
    const dadosForm = {
      nome: this.nome,
      email: this.email,
      idade: this.idade,
      sexo: this.sexo,
      senha: this.senha,
    };
    let usuario;

    if (!this.isCadastro) {
      usuario = {id: this.usuario.id, ...dadosForm};
    } else {
      usuario = dadosForm;
    }

    const resp = await this.userService.inserir(usuario);

    console.log(resp);
  }

  limpar() {
    this.nome = '';
    this.email = '';
    this.idade = 18;
    this.sexo = '';
    this.senha = '';
    this.confSenha = '';

    if (!this.isCadastro) {
      this.router.navigateByUrl('/admin/search-users');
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