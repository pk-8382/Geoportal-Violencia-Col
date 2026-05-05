import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import type { LayerItem } from '../../core/models/layer.model';
import { LayerStateService } from '../../state/layer.state';

@Component({
  selector: 'app-layer-panel',
  templateUrl: './layer-panel.component.html',
  styleUrl: './layer-panel.component.scss',
})
export class LayerPanelComponent {
  readonly layers$: Observable<LayerItem[]>;

  constructor(private readonly layerState: LayerStateService) {
    this.layers$ = this.layerState.layers$;
  }

  onToggle(id: string): void {
    void this.layerState.toggleVisibility(id);
  }
}
