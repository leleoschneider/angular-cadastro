import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { UsuariosService } from '../../../services/usuarios/usuarios.service';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; 
import { ConfirmacaoExclusaoComponent } from '../../../componentes/dialogs/confirmacao-exclusao/confirmacao-exclusao.component';


@Component({
  selector: 'app-filtra-usuarios',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule, 
  ],
  templateUrl: './filtra-usuarios.component.html',
  styleUrl: './filtra-usuarios.component.css'
})
export class FiltraUsuariosComponent implements OnInit {
  private readonly userService = inject(UsuariosService);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog); 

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

  excluirUsuario(usuario: any) {
    const dialogRef = this.dialog.open(ConfirmacaoExclusaoComponent, {
    width: '400px',
    position: { top: '100vh' }, 
    data: { nome: usuario.nome }
    });

    dialogRef.afterClosed().subscribe(async (resultado: boolean) => {
      if (resultado) {
        await this.userService.excluir(usuario);
        this.buscarUsuarios(); 
      }
    });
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