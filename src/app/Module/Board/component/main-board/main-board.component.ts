import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import {  Observable } from 'rxjs';

import { Task,} from '../../../../Models/task';
import { loadTasks } from '../../../../Store/task/actions';
import {
  selectInProgressTasks,
  selectCompletedTasks,
  selectFilteredTasks,
  loadindSpinerTasks
} from '../../../../Store/task/selectors';

@Component({
  selector: 'app-main-board',
  templateUrl: './main-board.component.html',
  styleUrls: ['./main-board.component.css']
})
export class MainBoardComponent implements OnInit {
  Items$: Observable<Task[]> = this.store.select(selectFilteredTasks);
  inProgressTask$: Observable<Task[]> = this.store.select(selectInProgressTasks);
  completedTask$: Observable<Task[]> = this.store.select(selectCompletedTasks);
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerTasks);

  constructor(private store: Store) { }

   ngOnInit(): void {
     this.store.dispatch(loadTasks())
  }

}
