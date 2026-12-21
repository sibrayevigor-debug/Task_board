import { inject } from '@angular/core';
import { CanActivateFn, ResolveFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { filter, map, take } from 'rxjs';
import * as UserActions from '../Store/user/action';
import { selectAllUsers, selectCurrentUser } from '../Store/user/selectors';
import { User } from '../Models/user';



export const UsersResolver : ResolveFn< User[]> = () => {
    const store = inject(Store);
    store.dispatch(UserActions.loadUsers());

    return store.select(selectAllUsers).pipe(
        filter((users) => users.length >0),
        take(1)
    );
}

export const AuthGuard : CanActivateFn = () => {
    const store = inject(Store);
    const router = inject(Router);

    return store.select(selectCurrentUser).pipe(
        take(1),
        map((user) => (user? true: router.createUrlTree(['/login'])))
     );
}