import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { EMPTY, Observable, switchMap, map} from 'rxjs';

import { Task } from '../../../../Models/task';
import { User } from '../../../../Models/user';
import { loadTaskById, putTask, deletTask } from '../../../../Store/task/actions';
import { selectTaskById } from '../../../../Store/task/selectors';
import { selectAllUsers } from '../../../../Store/user/selectors';

@Component({
  selector: 'app-backlog-information',
  templateUrl: './backlog-information.component.html',
  styleUrls: ['./backlog-information.component.css']
})
export class BacklogInformationComponent {
   users$: Observable<User[]> = this.store.select(selectAllUsers);
   isEditing$: Observable<boolean> = this.route.queryParamMap.pipe(
   map(params => params.get('edit') === 'true'));
   task$: Observable<Task| undefined> = this.route.paramMap.pipe(switchMap(params => {
    const id = params.get('id');
    if (!id)  return EMPTY;
    this.store.dispatch(loadTaskById({id}));
    return this.store.select(selectTaskById(id));
   })
  );

   constructor(
    private route: ActivatedRoute,
    private router: Router,
    private store: Store){}

  onSaveTask(updatedTask: Task): void {
    this.store.dispatch(putTask({ task: updatedTask }));
    this.router.navigate([],{relativeTo: this.route, queryParams:{}})
  }

  onDeleteTask(id: string | number): void {
    this.store.dispatch(deletTask({ id }));
    this.router.navigate(['/tasks']);
  }

  
}
