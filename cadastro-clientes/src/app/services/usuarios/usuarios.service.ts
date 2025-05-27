import { Injectable, inject } from '@angular/core';
import { FirebaseService } from '../firebase/firebase.service';
import {getFirestore, collection, getDocs} from 'firebase/firestore'

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private readonly USUARIOS_TABLE: any [] = [];
  private readonly _APP = inject(FirebaseService);
  private readonly _DB = getFirestore(this._APP.getConnection());

  constructor() { }

  inserir(usuario: any) {
    this.USUARIOS_TABLE.push(usuario);
  }

  async listar (){
    const userCollection = collection(this._DB, 'usuarios');
    const userSnap = await getDocs(userCollection);
    const userData: any [] = [];

    userSnap.forEach(
      (user: any) => userData.push ({id: user.id, ...user.data()})
    );

    return userData;
  }
}
