import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmacao-exclusao',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './confirmacao-exclusao.component.html',
  styleUrl: './confirmacao-exclusao.component.css'
})

export class ConfirmacaoExclusaoComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmacaoExclusaoComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { nome: string }
  ) {}

  fecharDialogo(resultado: boolean): void {
    this.dialogRef.close(resultado);
  }
  
}