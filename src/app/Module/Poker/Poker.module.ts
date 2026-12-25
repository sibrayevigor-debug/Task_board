import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';

import {MainPokerComponent} from './component/main-poker/main-poker.component'

import { pockerReducer } from '../../Store/poker/reducer';
import { PokersEffects } from '../../Store/poker/effects';

import { SharedModule } from '../Shared/shared.module';
import { TablePokerComponent } from './component/table-poker/table-poker.component';
import { DeckPokerComponent } from './component/deck-poker/deck-poker.component';
import { EstimateFormPokerComponent } from './component/estimate-form-poker/estimate-form-poker.component';

const routes: Routes = [
  { path: '', component: MainPokerComponent },
  { path: ':id', component: MainPokerComponent }
];

@NgModule({
  declarations: [
    MainPokerComponent,
    TablePokerComponent,
    DeckPokerComponent,
    EstimateFormPokerComponent

  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    RouterModule.forChild(routes),
    StoreModule.forFeature('poker', pockerReducer),
    EffectsModule.forFeature([PokersEffects])

  ],
  providers: [],
  bootstrap: []
})
export class PokerModule { }