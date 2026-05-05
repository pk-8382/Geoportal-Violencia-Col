import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export type ToastType = 'info' | 'error';

export interface ToastMessage {
  text: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly toastSubject = new Subject<ToastMessage>();
  readonly toast$ = this.toastSubject.asObservable();

  info(text: string): void {
    this.toastSubject.next({ text, type: 'info' });
  }

  error(text: string): void {
    this.toastSubject.next({ text, type: 'error' });
  }
}
