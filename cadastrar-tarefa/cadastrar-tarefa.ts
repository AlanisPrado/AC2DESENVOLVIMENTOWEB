import { Component } from '@angular/core';
import { TarefaService, Tarefa } from '../tarefa-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cadastrar-tarefa',
  imports: [FormsModule],
  templateUrl: './cadastrar-tarefa.html',
  styleUrls: ['./cadastrar-tarefa.css']
})
export class CadastrarTarefa {
  tarefa: Tarefa = { titulo: '', finalizada: false };

  constructor(private tarefaService: TarefaService) {}

  adicionar(): void {
    this.tarefaService.adicionarTarefa({ ...this.tarefa });
    this.tarefa = { titulo: '', finalizada: false };
  }
}
