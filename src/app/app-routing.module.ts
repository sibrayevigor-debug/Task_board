import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {AuthGuard} from './Guard/user'
import { ErrorPageComponent } from './Module/ErrorPage/error-page/error-page.component'

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () => import('./Module/Login/login.module').then(m => m.LoginModule)
  },
  {
    path: 'tasks',
    loadChildren: () => import('./Module/Backlog/backlog.module').then(m => m.BacklogModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'board',
    loadChildren: () => import('./Module/Board/board.module').then(m => m.BoardModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'calendar',
    loadChildren: () => import('./Module/Calendar/calendar.module').then(m => m.CalendarModule),
    canActivate: [AuthGuard]
  },
  {path: 'server-error' , component: ErrorPageComponent},
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
