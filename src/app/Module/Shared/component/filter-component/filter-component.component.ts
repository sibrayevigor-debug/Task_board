import { Component, OnDestroy,OnInit} from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';

import { Prior, Status, } from '../../../../Models/task';
import { resetTaskFilter, setTaskFilter } from '../../../../Store/task/actions';

@Component({
  selector: 'app-filter-component',
  templateUrl: './filter-component.component.html',
  styleUrls: ['./filter-component.component.css']
})
export class FilterComponent implements OnInit, OnDestroy{

  // Списки значений из Enum для *ngFor в HTML
  statuses = Object.values(Status);
  priors = Object.values(Prior);

  // Реактивная форма фильтрации (nonNullable гарантирует строгие типы при reset)
  filterForm = this.fb.nonNullable.group({
    id: [null as number | null],
    search: [''],
    status: [''],
    prior: [''],
    estimate: [null as number | null],
    sprint: [null as number | null],
    assigneeName: [''],
    reporterName: ['']
  });

  private sub?: Subscription;

   constructor(
    private fb: FormBuilder,
   private store: Store) {}

  ngOnInit(): void {
    this.sub = this.filterForm.valueChanges.subscribe(() => {
      this.store.dispatch(setTaskFilter({filter: this.filterForm.getRawValue()}))
    });
  }

  // Сбрасывает поля формы без повторного вызова valueChanges и очищает фильтр в Store
  resetFilters(): void {
    this.filterForm.reset({
      id: null,
      search: '',
      status: '',
      prior: '',
      estimate: null,
      sprint: null,
      assigneeName: '',
      reporterName: ''
    });

    this.store.dispatch(resetTaskFilter());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
