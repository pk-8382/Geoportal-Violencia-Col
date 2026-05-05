import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayerPanelComponent } from './layer-panel.component';
import { LayerItemComponent } from './layer-item/layer-item.component';

@NgModule({
  imports: [CommonModule],
  declarations: [LayerPanelComponent, LayerItemComponent],
  exports: [LayerPanelComponent],
})
export class LayerPanelModule {}
