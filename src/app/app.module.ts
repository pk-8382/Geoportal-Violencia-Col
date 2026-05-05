import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core/core.module';
import { MapViewerModule } from './features/map-viewer/map-viewer.module';
import { LayerPanelModule } from './features/layer-panel/layer-panel.module';
import { InfoPanelModule } from './features/info-panel/info-panel.module';
import { ToolbarModule } from './features/toolbar/toolbar.module';
import { DrawToolsModule } from './features/draw-tools/draw-tools.module';
import { SharedModule } from './shared/shared.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    SharedModule,
    MapViewerModule,
    LayerPanelModule,
    InfoPanelModule,
    ToolbarModule,
    DrawToolsModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
