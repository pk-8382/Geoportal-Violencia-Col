import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import type { DrawFeature } from '../../core/models/draw-feature.model';
import { DrawService } from '../../core/services/draw.service';
import { DrawStateService } from '../../state/draw.state';

@Component({
  selector: 'app-draw-tools',
  templateUrl: './draw-tools.component.html',
  styleUrl: './draw-tools.component.scss',
})
export class DrawToolsComponent {
  readonly features$: Observable<DrawFeature[]>;

  constructor(
    private readonly drawState: DrawStateService,
    private readonly drawService: DrawService,
  ) {
    this.features$ = this.drawState.features$;
  }

  remove(id: string): void {
    this.drawService.deleteFeature(id);
  }

  clearAll(): void {
    this.drawService.clearAll();
  }
}
