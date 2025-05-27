import { Injectable } from '@angular/core';
import { initializeApp } from "firebase/app";

@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  private readonly _FIREBASE_CONFIG   = {
    apiKey: "AIzaSyD236HB2qDifkiojuZNEef3LSdz6RRTK7Y",
    authDomain: "j-gb-pw2-2025-leonardo.firebaseapp.com",
    projectId: "j-gb-pw2-2025-leonardo",
    storageBucket: "j-gb-pw2-2025-leonardo.firebasestorage.app",
    messagingSenderId: "1079821280708",
    appId: "1:1079821280708:web:87b833985fe09091893091"

  };

  private readonly _APP = initializeApp(this._FIREBASE_CONFIG);

  constructor() { }

  getConnection () {
    return this._APP;
  }
}

