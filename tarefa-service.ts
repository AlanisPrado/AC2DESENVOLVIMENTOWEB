import { Injectable } from '@angular/core';

export interface Tarefa {
  titulo: string;
  finalizada: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private listaTarefas: Tarefa[] = [];

  total: number = this.listaTarefas.length;

  obterTarefas(): Tarefa[] {
    return this.listaTarefas;
  }

  adicionarTarefa(tarefa: Tarefa): void {
    this.listaTarefas.push(tarefa);
  }

  excluirTarefa(posicao: number): void {
    this.listaTarefas.splice(posicao, 1);
  }

  concluirTarefa(posicao: number): void {
    this.listaTarefas[posicao].finalizada = true;
  }
}
