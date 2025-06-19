import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { UsuariosService } from '../../../services/usuarios/usuarios.service';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-filtra-usuarios',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './filtra-usuarios.component.html',
  styleUrl: './filtra-usuarios.component.css'
})
export class FiltraUsuariosComponent implements OnInit {
  private readonly userService = inject(UsuariosService);
  private readonly router = inject(Router);
  usuarios: any[] = [];
  displayedColumns: string[] = [];
  dataSource: any[] = [];

  ngOnInit(): void {
    this.buscarUsuarios();
  }

  async buscarUsuarios() {
    this.usuarios = await this.userService.listar();
    this.dataSource = this.usuarios;
    this.displayedColumns = ['nome', 'email', 'sexo', 'idade', 'operacoes'];
  }

  async excluirUsuario(usuario: any) {
    const resp = await this.userService.excluir(usuario);

    this.buscarUsuarios();

    console.log(resp);
  }

  sexoUsuario(usuario: any) {
    return ( usuario.sexo === 'm' ? 'Masculino' :
             usuario.sexo === 'f' ? 'Feminino' :
             'Não informado' );
  }

  editarUsuario(usuario: any) {
    this.userService.salvarUsuarioTemporario(usuario);
    this.router.navigateByUrl('/admin/edit-user');
  }
}