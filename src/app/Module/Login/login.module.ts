import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { MainLoginComponent } from './component/main-login/main-login.component';
import { UsersResolver } from '../../Guard/user';
import { SharedModule } from '../Shared/shared.module';
import { AdditionLoginComponent } from './component/addition-login/addition-login.component';
import { SelectLoginComponent } from './component/select-login/select-login.component';


const routes: Routes = [
  {
    path: '',
    component: MainLoginComponent,
    resolve: { users: UsersResolver }
  }
];

@NgModule({
  declarations: [
    MainLoginComponent,
    AdditionLoginComponent,
    SelectLoginComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
  ],
  providers: [],
  bootstrap: []
})
export class LoginModule { }