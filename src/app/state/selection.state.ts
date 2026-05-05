import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import type { FeatureInfo } from '../core/models/feature-info.model';

@Injectable({ providedIn: 'root' })
export class SelectionStateService {
  private readonly selectionSubject = new BehaviorSubject<FeatureInfo | null>(null);
  readonly selection$ = this.selectionSubject.asObservable();

  select(info: FeatureInfo): void {
    this.selectionSubject.next(info);
  }

  clear(): void {
    this.selectionSubject.next(null);
  }

  getSelection(): FeatureInfo | null {
    return this.selectionSubject.value;
  }
}
