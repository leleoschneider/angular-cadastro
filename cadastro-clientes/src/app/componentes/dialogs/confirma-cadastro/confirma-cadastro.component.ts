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
  templateUrl: 'confirma-cadastro.component.html',
  styleUrl: './confirma-cadastro.component.css'
})

export class AtualizacaoComponent {

  constructor(
    public dialogRef: MatDialogRef<AtualizacaoComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { nome: string }
  ) {}

  fecharDialogo(resultado: boolean): void {
    this.dialogRef.close(resultado);
    
  }
}