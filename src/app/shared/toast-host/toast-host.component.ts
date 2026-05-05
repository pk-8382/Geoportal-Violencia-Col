import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import type { ToastMessage } from '../../core/services/notification.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-toast-host',
  templateUrl: './toast-host.component.html',
  styleUrl: './toast-host.component.scss',
})
export class ToastHostComponent implements OnInit, OnDestroy {
  toast: ToastMessage | null = null;
  private sub?: Subscription;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly notifications: NotificationService) {}

  ngOnInit(): void {
    this.sub = this.notifications.toast$.subscribe((t) => {
      this.toast = t;
      if (this.hideTimer) clearTimeout(this.hideTimer);
      this.hideTimer = setTimeout(() => (this.toast = null), 4500);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    if (this.hideTimer) clearTimeout(this.hideTimer);
  }
}
