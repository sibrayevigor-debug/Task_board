import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';

import { CommentForm } from '../../../Models/comment';

@Injectable({
  providedIn: 'root'
})
export class CommentFormServiceService {

  constructor(
    private fb: FormBuilder
  ){}
  
  createForm(
    userId: string | number | null = null,
    taskId: string | number | null = null
    ): 
    FormGroup<CommentForm> {
    return this.fb.nonNullable.group({
      message: ['', Validators.required],
      userId: this.fb.control<string | number | null>({ value: userId, disabled: true }),
      taskId: this.fb.control<string | number | null>({ value: taskId, disabled: true }),
    });
  }
}

