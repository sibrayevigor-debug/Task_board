import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { deletTask } from '../../../../Store/task/actions';

@Component({
  selector: 'app-delet-backlog',
  templateUrl: './delet-backlog.component.html',
  styleUrls: ['./delet-backlog.component.css']
})
export class DeletBacklogComponent {
@Input() id?: string | number;

  constructor(
    private store: Store,
    private router: Router
  ) {}

   onDelete(): void {
    if (this.id === undefined || this.id === null) return;

    this.store.dispatch(deletTask({id:this.id}));
    this.router.navigate(['/tasks']);
   }
}
