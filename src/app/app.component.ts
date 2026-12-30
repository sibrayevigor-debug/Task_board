import { Component, Inject, LOCALE_ID, OnInit  } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { User } from './Models/user';
import { selectCurrentUser } from './Store/user/selectors';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);
  currentPageTitle = '';
  public currentLocale: string;

  constructor(
    private store: Store,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    @Inject(LOCALE_ID) locale: string
  ){
     this.currentLocale = locale;
  }

  ngOnInit(): void {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let route = this.activatedRoute.firstChild;
        while (route?.firstChild) {
          route = route.firstChild;
        }
        return route?.snapshot.data['title'] || '';
      })
    ).subscribe((title: string) => {
      this.currentPageTitle = title;
    });
  }
}
