import { Component, Input } from '@angular/core';

import { Task, Status } from '../../../../Models/task';

@Component({
  selector: 'app-companent-board',
  templateUrl: './companent-board.component.html',
  styleUrls: ['./companent-board.component.css']
})
export class CompanentBoard  {

  readonly status = Status;

  @Input() Items: Task[] | null = [];
  @Input() inProgressTask: Task[] | null = [];
  @Input() completedTask: Task[] | null = [];

}
