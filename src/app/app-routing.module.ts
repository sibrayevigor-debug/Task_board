import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '', pathMatch: 'full' },
  {
    path: 'tasks',
    loadChildren: () => import('./Module/Backlog/backlog.module').then(m => m.BacklogModule)
  },
  {
    path: 'board',
    loadChildren: () => import('./Module/Board/board.module').then(m => m.BoardModule)
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
