import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-information-calendar',
  templateUrl: './information-calendar.component.html',
  styleUrls: ['./information-calendar.component.css']
})
export class InformationCalendarComponent implements OnInit{
  private route = inject(ActivatedRoute);

   selectedDate$ = this.route.paramMap.pipe(
    map(params => params.get('date') ?? '')
  );

  ngOnInit(): void {
    
  }

}
