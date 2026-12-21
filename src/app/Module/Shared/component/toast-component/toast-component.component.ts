import { Component } from '@angular/core';
import { ToastService } from '../../../../Serves/toast-service.service/toast-service.service';

@Component({
  selector: 'app-toast-component',
  templateUrl: './toast-component.component.html',
  styleUrls: ['./toast-component.component.css']
})
export class ToastComponent {
  constructor(public toastService: ToastService) {}
}
