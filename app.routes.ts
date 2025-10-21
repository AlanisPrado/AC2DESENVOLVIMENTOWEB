import { Routes } from '@angular/router';
// import { ListaProdutos } from './lista-produtos/lista-produtos';
// import { ListarAlunos } from './listar-alunos/listar-alunos';
// import { Tema } from './tema/tema';
// import { Carrinho } from './carrinho/carrinho';
// import { Cadastro } from './cadastro/cadastro';
// import { Lista } from './lista/lista';
// import { Livros } from './livros/livros';
// import { Elimina } from './elimina/elimina';
import { CadastrarTarefa } from './cadastrar-tarefa/cadastrar-tarefa';
import { ListarTarefa } from './listar-tarefa/listar-tarefa';


export const routes: Routes = [

    // { path: 'listaProduto', component: ListaProdutos },
    // { path: 'listarAlunos', component: ListarAlunos },
    // { path: 'tema', component: Tema },
    // { path: 'carrinho', component: Carrinho },
    // { path: 'cadastro', component: Cadastro },
    // { path: 'lista', component: Lista },
    // { path: 'livros', component: Livros },
    // { path: 'elimina', component: Elimina },
    { path: 'cadastrarTarefa', component: CadastrarTarefa },
  { path: 'listarTarefa', component: ListarTarefa },
    

];
