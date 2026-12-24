import { FormControl } from '@angular/forms';

import {User} from './user'
import {Task} from './task'

export interface Comment{
    id: number | string;
    message: string;
    userId:number | string;
    taskId:number | string;
}

export interface CommentForm {
    message: FormControl<string>;
    userId: FormControl<string | number | null>;
    taskId: FormControl<string | number | null>;
}