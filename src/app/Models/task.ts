import { FormControl } from '@angular/forms';

import {User} from './user'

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

// Словари локализованных подписей для интерфейса
export const STATUS_LABELS: Record<Status, string> = {
  [Status.InProgress]: $localize`:@@statusInProgress:In Progress`,
  [Status.Completed]: $localize`:@@statusCompleted:Completed`,
};

export const PRIOR_LABELS: Record<Prior, string> = {
  [Prior.Critical]: $localize`:@@priorCritical:Critical`,
  [Prior.High]: $localize`:@@priorHigh:High`,
  [Prior.Medium]: $localize`:@@priorMedium:Medium`,
  [Prior.Low]: $localize`:@@priorLow:Low`,
};

export interface Task {
  id: number | string;
  name: string;
  description: string;
  status: Status;
  estimate: number;
  assignee: User | null;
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
  assignee: FormControl<User | null>;
  reporter: FormControl<User | null>;
  labels: FormControl<string>;
  sprint: FormControl<number>;
  prior: FormControl<Prior>;
}