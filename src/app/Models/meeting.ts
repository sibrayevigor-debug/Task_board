import { FormControl } from '@angular/forms';

import {User} from './user'

export enum MeetingRole {
  Organizer = 'Организатор',
  Creator = 'Создатель',
  Participant = 'Участник',
  None = ''
}

export interface Meeting{
  id?: number | string;
  name: string;
  reporter: number | string;
  description: string;
  date: string;
  userIds: (number | string)[];
}


export interface MeetingForm {
  name: FormControl<string>;
  reporter:FormControl<User | null>;
  description: FormControl<string>;
  date:FormControl<string>;
  nameUser: FormControl<User[]>;
}