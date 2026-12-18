import { Component, Input } from '@angular/core';



@Component({
  selector: 'app-delet-backlog',
  templateUrl: './delet-backlog.component.html',
  styleUrls: ['./delet-backlog.component.css']
})
export class DeletBacklogComponent {
@Input() id?: string | number;
}
