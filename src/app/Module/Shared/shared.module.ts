import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import {FilterComponent} from './component/filter-component/filter-component.component';
import {LoadingSpinerComponent } from './component/loading-spiner-component/loading-spiner-component.component'
import {ToastComponent} from './component/toast-component/toast-component.component';
import { DeletComponent } from './component/delet-component/delet-component.component';
import { TooltipComponent } from './component/tooltip-component/tooltip-component.component';
import { TooltipDirective } from './directives/tooltip-directive.directive'




@NgModule({
  declarations: [
    FilterComponent,
    LoadingSpinerComponent,
    ToastComponent,
    DeletComponent,
    TooltipComponent,
    TooltipDirective,

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
  ],
  exports:[
    FilterComponent,
    LoadingSpinerComponent,
    ToastComponent,
    DeletComponent,
    TooltipComponent,
    TooltipDirective
  ],
  providers: [],
  bootstrap: []
})
export class SharedModule { }