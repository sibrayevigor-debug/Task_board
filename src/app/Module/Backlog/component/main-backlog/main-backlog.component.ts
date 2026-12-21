import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Task } from '../../../../Models/task'; 
import { loadTasks } from '../../../../Store/task/actions';
import { selectFilteredTasks , loadindSpinerTasks} from '../../../../Store/task/selectors';


@Component({
  selector: 'app-main-backlog',
  templateUrl: './main-backlog.component.html',
  styleUrls: ['./main-backlog.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainBacklogComponent implements OnInit {

  constructor(private store: Store) {}

  tasks$ : Observable<Task[]> = this.store.select(selectFilteredTasks);
  isLoading$: Observable<boolean> = this.store.select(loadindSpinerTasks);

  ngOnInit(): void {
    this.store.dispatch(loadTasks());
  }

}
