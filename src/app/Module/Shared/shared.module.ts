import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import {FilterComponent} from './component/filter-component/filter-component.component'




@NgModule({
  declarations: [
    FilterComponent

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  exports:[
    FilterComponent
  ],
  providers: [],
  bootstrap: []
})
export class SharedModule { }