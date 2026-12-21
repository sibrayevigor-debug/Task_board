import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormControl} from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../../../Models/user';
import * as UserActions from '../../../../Store/user/action';
import { selectAllUsers, loadindSpinerUsers } from '../../../../Store/user/selectors';

interface UserForm {
  select: FormControl<User | null>;
  create: FormControl<string>;
}

@Component({
  selector: 'app-main-login',
  templateUrl: './main-login.component.html',
  styleUrls: ['./main-login.component.css']
})


export class MainLoginComponent {

  

  user$ : Observable<User[]> = this.store.select(selectAllUsers);
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerUsers);
  userForm!: FormGroup<UserForm>;

  constructor(
  private fb: FormBuilder,
  private store: Store,) {}

  selectedUserId: string | number | null = null;
  newUserName: string = '';

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
      this.userForm = this.fb.nonNullable.group({
        select: this.fb.control<User | null>(null),
        create: ['']
      });
    }



  // -- !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
  onLogin(): void {
    const selectedUser = this.userForm.controls.select.value;
    if (!selectedUser) return

    this.store.dispatch(UserActions.selectUser({id: selectedUser.id}))
  }

  onCreate() : void{
    const  trimmedName = this.userForm.controls.create.value.trim();
    if(!trimmedName) return;

    this.store.dispatch(UserActions.createUsers({ users: { name: trimmedName } }));
  this.newUserName = '';
  }
  // -- !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

}
