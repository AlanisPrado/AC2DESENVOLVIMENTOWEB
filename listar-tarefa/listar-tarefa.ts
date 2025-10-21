import { Component } from '@angular/core';
import { TarefaService, Tarefa } from '../tarefa-service';

@Component({
  selector: 'app-listar-tarefa',
  templateUrl: './listar-tarefa.html',
  styleUrls: ['./listar-tarefa.css']  
})
export class ListarTarefa {
  tarefas: Tarefa[] = [];
  contador: number = 0;

  constructor(private tarefaService: TarefaService) {
    this.atualizarLista();
  }

  atualizarLista(): void {
    this.tarefas = this.tarefaService.obterTarefas();
    this.contador = this.tarefas.length;
  }

  remover(posicao: number): void {
    this.tarefaService.excluirTarefa(posicao);
    this.atualizarLista();
  }

  marcarConcluida(posicao: number): void {
    this.tarefaService.concluirTarefa(posicao);
    this.atualizarLista();
  }
}
