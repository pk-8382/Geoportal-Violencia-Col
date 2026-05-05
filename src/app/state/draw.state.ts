import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import type { DrawFeature } from '../core/models/draw-feature.model';

@Injectable({ providedIn: 'root' })
export class DrawStateService {
  private readonly featuresSubject = new BehaviorSubject<DrawFeature[]>([]);
  readonly features$ = this.featuresSubject.asObservable();

  add(feature: DrawFeature): void {
    this.featuresSubject.next([...this.featuresSubject.value, feature]);
  }

  remove(id: string): void {
    this.featuresSubject.next(this.featuresSubject.value.filter((f) => f.id !== id));
  }

  clearAll(): void {
    this.featuresSubject.next([]);
  }

  getAll(): DrawFeature[] {
    return this.featuresSubject.value;
  }
}
