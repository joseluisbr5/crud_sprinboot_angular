import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ServidorGraphqlService } from '../../services/servidor-graphql.service';

@Component({
  selector: 'app-servidores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './servidores.component.html',
  styleUrls: []
})
export class ServidoresComponent implements OnInit {

  servidores: any[] = [];

  novoServidor = {
    nome: '',
    cargo: ''
  };

  servidorEditando: any = null;

  constructor(private service: ServidorGraphqlService) {}

  ngOnInit(): void {
    this.carregarServidores();
  }

  carregarServidores(): void {
    this.service.listar().subscribe({
      next: (data: any[]) => this.servidores = data,
      error: (err: any) => console.error(err)
    });
  }

  cadastrar(): void {
    this.service.cadastrar(this.novoServidor).subscribe(() => {
      this.novoServidor = { nome: '', cargo: '' };
      this.carregarServidores();
    });
  }

  remover(id: number): void {
    if (!confirm('Deseja remover este servidor?')) return;

    this.service.remover(id).subscribe(() => {
      this.carregarServidores();
    });
  }

  editar(servidor: any): void {
    this.servidorEditando = { ...servidor };
  }

  salvarEdicao(): void {
  if (!this.servidorEditando) {
    console.warn('Nenhum servidor em edição');
    return;
  }

  const { id, ...input } = this.servidorEditando;

  this.service.atualizar(id, input).subscribe(() => {
    this.servidorEditando = null;
    this.carregarServidores();
  });
}


  cancelarEdicao(): void {
    this.servidorEditando = null;
  }
}
