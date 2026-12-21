import { Component, Input, Output,EventEmitter } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-addition-login',
  templateUrl: './addition-login.component.html',
  styleUrls: ['./addition-login.component.css']
})
export class AdditionLoginComponent {
@Input() isLoading: boolean | null = false;
@Output() create = new EventEmitter<string>();

    createUserControl = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required]
  });

   onCreate() : void{
      const trimmedName = this.createUserControl.value.trim();
      if (!trimmedName) return;
  
      this.create.emit(trimmedName);
      this.createUserControl.reset();
   }

}
