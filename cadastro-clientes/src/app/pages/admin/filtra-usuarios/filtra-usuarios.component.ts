import { Component, inject, OnInit } from '@angular/core';
import { UsuariosService } from '../../../services/usuarios/usuarios.service';

@Component({
  selector: 'app-filtra-usuarios',
  standalone: true,
  imports: [],
  templateUrl: './filtra-usuarios.component.html',
  styleUrl: './filtra-usuarios.component.css'
})
export class FiltraUsuariosComponent implements OnInit{
  private readonly userService = inject(UsuariosService);

  ngOnInit(): void {
    this.buscarUsuarios()
  }

  async buscarUsuarios() {
    console.log(await this.userService.listar());

  }
}
