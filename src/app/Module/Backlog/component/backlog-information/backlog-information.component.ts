import { Component, OnInit } from '@angular/core';
import { ActivatedRoute} from '@angular/router';
import { Store } from '@ngrx/store';
import { EMPTY, switchMap } from 'rxjs';

import { Task } from '../../../../Models/task'; 
import { loadTaskById } from '../../../../Store/task/actions'; 
import { selectTaskById } from '../../../../Store/task/selectors';

@Component({
  selector: 'app-backlog-information',
  templateUrl: './backlog-information.component.html',
  styleUrls: ['./backlog-information.component.css']
})
export class BacklogInformationComponent  implements OnInit{
   task?: Task;
   id?: string | number;

   constructor(
    private route: ActivatedRoute,
    private store: Store){}

  ngOnInit(): void {
  this.route.paramMap.pipe(switchMap(params => {
    const id = params.get('id');
    if (!id)  return EMPTY;
    this.id = id;
    this.store.dispatch(loadTaskById({id}));
    return this.store.select(selectTaskById(id));
    })
  ).subscribe(task => {
    this.task = task;
  })
  }
}
