import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { MainBacklogComponent } from './component/main-backlog/main-backlog.component'; 
import {BacklogInformationComponent } from './component/backlog-information/backlog-information.component';
import { AdditionBacklogComponent } from './component/addition-backlog/addition-backlog.component'; 



const routes: Routes = [
  { path: '', component: MainBacklogComponent,
    children: [
      { path: ':id', component: BacklogInformationComponent }
    ]
  }
];

@NgModule({
  declarations: [
    MainBacklogComponent,
    BacklogInformationComponent,
    AdditionBacklogComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes)

  ],
  providers: [],
  bootstrap: []
})
export class BacklogModule { }
