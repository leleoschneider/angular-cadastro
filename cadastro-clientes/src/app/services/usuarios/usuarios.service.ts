import { Injectable, inject } from '@angular/core';
import { FirebaseService } from '../firebase/firebase.service';
// ADICIONADO: Importar 'updateDoc' para poder atualizar um documento
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private readonly _APP = inject(FirebaseService);
  private readonly _DB = getFirestore(this._APP.getConnection());
  private readonly _COLLECTION = collection(this._DB, 'usuarios');
  private _userTEMP: any = undefined; // MODIFICADO: Adicionado 'any' para melhor tipagem

  constructor() { }

  async inserir(usuario: any) {
    // Para garantir que não salvamos o 'id' dentro do documento no Firestore
    const dadosParaSalvar = { ...usuario };
    delete dadosParaSalvar.id;

    const userRef = await addDoc(this._COLLECTION, dadosParaSalvar);
    return `Usuário(a) ${usuario.nome} (${userRef.id}) cadastrado(a) com sucesso!`;
  }

  async excluir(usuario: any) {
    await deleteDoc(doc(this._COLLECTION, usuario.id));
    return `Usuário(a) ${usuario.nome} removido(a) com sucesso!`;
  }


  async atualizar(usuario: any) {

    const userDocRef = doc(this._DB, 'usuarios', usuario.id);
    const dadosParaAtualizar = { ...usuario };
    delete dadosParaAtualizar.id;
    await updateDoc(userDocRef, dadosParaAtualizar);
    return `Usuário(a) ${usuario.nome} atualizado(a) com sucesso!`;
  }

  async listar() {
    const userSnap = await getDocs(this._COLLECTION);
    const userData: any[] = [];

    userSnap.forEach(
      (user: any) => userData.push({id: user.id, ...user.data()})
    );
    
    return userData;
  }

  salvarUsuarioTemporario(usuario: any) {
    this._userTEMP = usuario;
  }

  getUsuarioTemporario() {
    const usuario = this._userTEMP;
    this._userTEMP = undefined;
    return usuario;
  }
}