import { Component, inject, OnInit } from '@angular/core';
import { UsuariosService } from '../../../services/usuarios/usuarios.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-filtra-usuarios',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './filtra-usuarios.component.html',
  styleUrl: './filtra-usuarios.component.css'
})
export class FiltraUsuariosComponent implements OnInit {
  private readonly userService = inject(UsuariosService);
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
}