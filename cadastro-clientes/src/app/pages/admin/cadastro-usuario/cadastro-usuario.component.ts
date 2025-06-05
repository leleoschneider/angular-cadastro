import { Component, inject } from '@angular/core';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { UsuariosService } from '../../../services/usuarios/usuarios.service';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
export class CadastroUsuarioComponent {
  nome: string = '';
  email: string = '';
  idade: number = 18;
  sexo: string = '';
  senha: string = '';
  confSenha: string = '';

  private readonly userService = inject(UsuariosService);

  constructor() {}

  async cadastrar() {
    const usuario = {
      nome: this.nome,
      email: this.email,
      idade: this.idade,
      sexo: this.sexo,
      senha: this.senha
    };

    const resp = await this.userService.inserir(usuario);
    console.log(resp);
  }
}
