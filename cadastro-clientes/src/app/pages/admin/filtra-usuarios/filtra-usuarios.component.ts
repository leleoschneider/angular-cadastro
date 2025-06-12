import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { UsuariosService } from '../../../services/usuarios/usuarios.service';

@Component({
  selector: 'app-filtra-usuarios',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './filtra-usuarios.component.html',
  styleUrl: './filtra-usuarios.component.css'
})
export class FiltraUsuariosComponent implements OnInit {
  private readonly userService = inject(UsuariosService);
  private readonly router = inject(Router);
  usuarios: any[] = [];

  ngOnInit(): void {
    this.buscarUsuarios();
  }

  async buscarUsuarios() {
    this.usuarios = [];

    this.usuarios = await this.userService.listar();
  }

  async excluirUsuario(usuario: any) {
    const resp = await this.userService.excluir(usuario);

    this.buscarUsuarios();

    console.log(resp);
  }

  sexoUsuario(usuario:any) {
    return ( usuario.sexo === 'm' ? 'Masculino' : 
             usuario.sexo === 'f' ? 'Feminino' : 
             'Não informado' );
  }

  editarUsuario(usuario: any) {
    this.userService.salvarUsuarioTemporario(usuario);
    this.router.navigateByUrl('/admin/edit-user');
  }
}