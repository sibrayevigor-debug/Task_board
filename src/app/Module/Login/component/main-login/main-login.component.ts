import { Component } from '@angular/core';
import { FormBuilder, FormGroup} from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../../../../Models/user';
import * as UserActions from '../../../../Store/user/action';
import { selectAllUsers, loadindSpinerUsers } from '../../../../Store/user/selectors';


@Component({
  selector: 'app-main-login',
  templateUrl: './main-login.component.html',
  styleUrls: ['./main-login.component.css']
})
export class MainLoginComponent {
  constructor(private store: Store) {}

  user$ : Observable<User[]> = this.store.select(selectAllUsers);
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerUsers);

  selectedUserId: string | number | null = null;
  newUserName: string = '';

  onLogin(): void {
    if (!this.selectedUserId) return

    this.store.dispatch(UserActions.selectUser({id: this.selectedUserId}))
  }

  onCreate() : void{
    const  trimmedName = this.newUserName.trim();
    if(trimmedName) return;

    this.store.dispatch(UserActions.createUsers({ users: { name: trimmedName } }));
  this.newUserName = '';
  }

}
