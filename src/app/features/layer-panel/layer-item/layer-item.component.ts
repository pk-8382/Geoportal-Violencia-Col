import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { LayerItem } from '../../../core/models/layer.model';

@Component({
  selector: 'app-layer-item',
  templateUrl: './layer-item.component.html',
  styleUrl: './layer-item.component.scss',
})
export class LayerItemComponent {
  @Input({ required: true }) layer!: LayerItem;
  @Output() toggle = new EventEmitter<string>();

  onToggle(): void {
    this.toggle.emit(this.layer.id);
  }

  swatchColor(): string {
    const s = this.layer.style;
    return s?.fillColor ?? s?.color ?? '#0e7490';
  }
}
