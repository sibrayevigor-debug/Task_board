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

export interface Task {
  id: number;
  name: string;
  description: string;
  status: Status;
  estimate: number;
  assignee?: User;
  reporter: User;
  labels: string;
  sprint:number;
  prior: Prior; 
}