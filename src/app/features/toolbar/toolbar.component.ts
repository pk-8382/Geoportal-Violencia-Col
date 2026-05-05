import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';
import { DrawService } from '../../core/services/draw.service';
import { MapService } from '../../core/services/map.service';
import { SelectionStateService } from '../../state/selection.state';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
})
export class ToolbarComponent {
  constructor(
    private readonly mapService: MapService,
    private readonly drawService: DrawService,
    private readonly selection: SelectionStateService,
  ) {}

  home(): void {
    const c = environment.map.center;
    this.mapService.setView(c, environment.map.zoom);
  }

  clear(): void {
    this.drawService.clearAll();
    this.selection.clear();
  }

  measure(): void {
    this.drawService.startMeasure();
  }
}
