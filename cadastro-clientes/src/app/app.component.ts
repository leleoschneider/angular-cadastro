import { Component, OnInit, ViewChild } from '@angular/core';
import { MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule} from '@angular/material/button';
import { UsuariosService } from './services/usuarios/usuarios.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatMenuModule } from '@angular/material/menu';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatMenuModule,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatSelectModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  @ViewChild('sideNav') side!: MatSidenav;
  nome: string = '';
  email: string = '';
  idade: number = 15;
  sexo: string = '';
  senha: string = '';
  confSenha: string = '';


  constructor(
    private readonly userService: UsuariosService
  ) {}

  ngOnInit(): void {
    this.listar();
  }

  mudarSideNav() {
    this.side.toggle();
  }

  cadastrar() {
    this.userService.inserir({
      nome: this.nome, 
      email: this.email,
      idade: this.idade,
      senha: this.senha
    });

    this.listar();

    if (this.senha !== this.confSenha) {
      alert("Senhas não são iguais!")
      console.error("Senhas não são iguais!")
    }
  }

  async listar() {
    console.log(this.userService.listar());
  }
}
