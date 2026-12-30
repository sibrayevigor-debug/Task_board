import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import {FilterComponent} from './component/filter-component/filter-component.component';
import {LoadingSpinerComponent } from './component/loading-spiner-component/loading-spiner-component.component'
import {ToastComponent} from './component/toast-component/toast-component.component';
import { DeletComponent } from './component/delet-component/delet-component.component';
import { TooltipComponent } from './component/tooltip-component/tooltip-component.component';
import { TooltipDirective } from './directives/tooltip-directive.directive';
import { ButtonComponent } from './component/button-component/button-component.component'
import { FormInputComponent } from './component/form-input-component/form-input-component.component'
import { CardComponent } from './component/card-component/card-component.component'

@NgModule({
  declarations: [
    FilterComponent,
    LoadingSpinerComponent,
    ToastComponent,
    DeletComponent,
    TooltipComponent,
    TooltipDirective,
    ButtonComponent,
    FormInputComponent,
    CardComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    FormsModule,
  ],
  exports:[
    FilterComponent,
    LoadingSpinerComponent,
    ToastComponent,
    DeletComponent,
    TooltipComponent,
    TooltipDirective,
    ButtonComponent,
    FormInputComponent,
    CardComponent,
  ],
  providers: [],
  bootstrap: []
})
export class SharedModule { }