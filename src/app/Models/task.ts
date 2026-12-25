import { FormControl } from '@angular/forms';

import { User } from './user'

export enum Status {
  InProgress = 'IN_PROGRESS',
  Completed = 'COMPLETED',
}

export enum Prior {
  Critical = 'CRITICAL',
  High = 'HIGH',
  Medium = 'MEDIUM',
  Low = 'LOW',
}

export interface Task {
  id: number | string;
  name: string;
  description: string;
  status: Status;
  estimate: number;
  assignee: User[] | null;
  reporter: User | null;
  labels: string;
  sprint:number;
  prior: Prior; 
}

export interface TaskFilter {
  id: number | null;
  search: string;       
  status: string;
  prior: string;
  estimate: number | null;
  sprint: number | null;
  assigneeName: string; 
  reporterName: string; 
}

export interface TaskForm {
  name: FormControl<string>;
  description: FormControl<string>;
  status: FormControl<Status>;
  estimate: FormControl<number>;
  assignee: FormControl<User[] | null>;
  reporter: FormControl<User | null>;
  labels: FormControl<string>;
  sprint: FormControl<number>;
  prior: FormControl<Prior>;
}