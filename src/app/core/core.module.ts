import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

/** Shared core barrel module (services use `providedIn: 'root'`). */
@NgModule({
  imports: [CommonModule],
  exports: [CommonModule],
})
export class CoreModule {}
