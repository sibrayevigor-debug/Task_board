import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { MainLoginComponent } from './component/main-login/main-login.component';
import { UsersResolver } from '../../Guard/user';
import { SharedModule } from '../Shared/shared.module';


const routes: Routes = [
  {
    path: '',
    component: MainLoginComponent,
    resolve: { users: UsersResolver }
  }
];

@NgModule({
  declarations: [
    MainLoginComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    RouterModule.forChild(routes),
  ],
  providers: [],
  bootstrap: []
})
export class LoginModule { }