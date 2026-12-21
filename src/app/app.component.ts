import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from './Models/user';
import { selectCurrentUser } from './Store/user/selectors';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);
  constructor(private store: Store) {}
}
