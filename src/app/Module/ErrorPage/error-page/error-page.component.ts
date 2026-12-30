import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { SharedModule } from '../../Shared/shared.module';

@Component({
  selector: 'app-error-page',
  standalone: true,
  imports: [CommonModule, SharedModule],
  templateUrl: './error-page.component.html',
  styleUrls: ['./error-page.component.css']
})
export class ErrorPageComponent {
  private router = inject(Router);

  retry(){
    this.router.navigate(['/']);
  }

}
