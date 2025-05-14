import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private readonly USUARIOS_TABLE: any [] = [];

  constructor() { }

  inserir(usuario: any) {
    this.USUARIOS_TABLE.push(usuario);
  }

  listar(){
    return this.USUARIOS_TABLE;
  }
}
