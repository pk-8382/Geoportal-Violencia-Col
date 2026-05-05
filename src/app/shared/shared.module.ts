import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastHostComponent } from './toast-host/toast-host.component';

@NgModule({
  imports: [CommonModule],
  declarations: [ToastHostComponent],
  exports: [ToastHostComponent],
})
export class SharedModule {}
