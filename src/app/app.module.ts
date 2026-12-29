import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { UsersReducer } from './Store/user/reducer';
import { UsersEffects } from './Store/user/effects';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import {SharedModule} from './Module/Shared/shared.module';
import { ErrorPageComponent } from './Module/ErrorPage/error-page/error-page.component';

import { ErrorInterceptor } from './Interceptors/error.interceptor';





@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ErrorPageComponent,
    SharedModule,
    StoreModule.forRoot({user: UsersReducer}, {}),
    EffectsModule.forRoot([UsersEffects])
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
