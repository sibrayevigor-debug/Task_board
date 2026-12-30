import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './Guard/user';
import { ErrorPageComponent } from './Module/ErrorPage/error-page/error-page.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () => import('./Module/Login/login.module').then(m => m.LoginModule),
    data: { title: 'Login' }
  },
  {
    path: 'tasks',
    loadChildren: () => import('./Module/Backlog/backlog.module').then(m => m.BacklogModule),
    canActivate: [AuthGuard],
    data: { title: 'Backlog' }
  },
  {
    path: 'board',
    loadChildren: () => import('./Module/Board/board.module').then(m => m.BoardModule),
    canActivate: [AuthGuard],
    data: { title: 'Board' }
  },
  {
    path: 'calendar',
    loadChildren: () => import('./Module/Calendar/calendar.module').then(m => m.CalendarModule),
    canActivate: [AuthGuard],
    data: { title: 'Calendar' }
  },
  { 
    path: 'server-error', 
    component: ErrorPageComponent,
    data: { title: 'Error' }
  },
  {
    path :'poker',
    loadChildren: () => import('./Module/Poker/Poker.module').then(m => m.PokerModule),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
