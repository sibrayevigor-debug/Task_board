import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

import { Task } from '../../../../Models/task'; 
import { User } from '../../../../Models/user';
import { loadTasks , createTask } from '../../../../Store/task/actions';
import { selectFilteredTasks , loadindSpinerTasks} from '../../../../Store/task/selectors';
import { selectAllUsers , selectCurrentUser} from '../../../../Store/user/selectors';
import { ToastService } from '../../../../Serves/toast-service.service/toast-service.service';




@Component({
  selector: 'app-main-backlog',
  templateUrl: './main-backlog.component.html',
  styleUrls: ['./main-backlog.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainBacklogComponent implements OnInit {

  constructor(
    private store: Store,
    private route: Router ) {}

  tasks$: Observable<Task[]> = this.store.select(selectFilteredTasks);
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerTasks);
  users$: Observable<User[]> = this.store.select(selectAllUsers);
  currentUser$: Observable<User | null> = this.store.select(selectCurrentUser);

  ngOnInit(): void {
    this.store.dispatch(loadTasks());
  }

  onCreateTask(newTask: Omit<Task, 'id'>): void {
    this.store.dispatch(createTask({ task: newTask }));
  }

  onEditTask(task:Task ): void{
    this.route.navigate(['/tasks', task.id],{queryParams :{edit : true}});
  }

}
