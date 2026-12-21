import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  // Источник данных для реактивного управления списком уведомлений
   private toastsSubject = new BehaviorSubject<string[]>([]);
   // Поток уведомлений только для чтения в компонентах
   public readonly toasts$: Observable<string[]> = this.toastsSubject.asObservable();

  //Публичный геттер для получения текущего снимка массива
  public get toasts(): string[] {
      return this.toastsSubject.getValue();
    }
   
  //Публичный геттер для получения текущего снимка массива
  public set toasts(value: string[]) {
      this.toastsSubject.next(value);
    }

  // Показать уведомление; по умолчанию исчезает через 5 секунд
   showToast(message: string, duration:number =5000){
    // Добавляем новое сообщение через иммутабельное обновление + сеттер (.next)
    this.toasts = [...this.toasts, message];

    setTimeout(() => {
      this.remove(message);
   }, duration);
  }

  // Удалить конкретное сообщение
  remove(toasts :string): void{
    this.toasts = this.toasts.filter(t=> t!== toasts);
  }

  // Получить текущий список сообщений (для отображения в шаблоне)
  getToast(): string[]{
    return this.toasts;
  }
}
