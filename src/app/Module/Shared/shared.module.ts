import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import {FilterComponent} from './component/filter-component/filter-component.component';
import { LoadingSpinerComponent } from './component/loading-spiner-component/loading-spiner-component.component'




@NgModule({
  declarations: [
    FilterComponent,
    LoadingSpinerComponent

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  exports:[
    FilterComponent,
    LoadingSpinerComponent
  ],
  providers: [],
  bootstrap: []
})
export class SharedModule { }