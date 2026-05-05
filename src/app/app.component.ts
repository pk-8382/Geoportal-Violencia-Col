import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { GeoDataError } from './core/models/geo-errors';
import { GeoDataService } from './core/services/geo-data.service';
import { MapService } from './core/services/map.service';
import { NotificationService } from './core/services/notification.service';
import { LayerStateService } from './state/layer.state';
import { SelectionStateService } from './state/selection.state';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'Geoportal Violencia Colombia';
  sideCollapsed = false;

  private subs = new Subscription();

  constructor(
    private readonly geoData: GeoDataService,
    private readonly layerState: LayerStateService,
    private readonly mapService: MapService,
    private readonly selection: SelectionStateService,
    private readonly notifications: NotificationService,
  ) {}

  ngOnInit(): void {
    void this.loadCatalog();

    this.subs.add(
      this.mapService.featureClick$.subscribe((evt) => {
        this.selection.select({
          layerId: evt.layerId,
          layerName: evt.layerName,
          externalId: evt.externalId,
          properties: evt.properties,
          infoTemplate: evt.infoTemplate,
        });
        this.mapService.fitBounds(evt.bounds);
      }),
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  toggleSide(): void {
    this.sideCollapsed = !this.sideCollapsed;
  }

  private async loadCatalog(): Promise<void> {
    try {
      const catalog = await this.geoData.getLayerCatalog();
      this.layerState.setLayersFromCatalog(catalog);
    } catch (e) {
      const msg = e instanceof GeoDataError ? e.message : 'No se pudo cargar el catálogo de capas';
      this.notifications.error(msg);
    }
  }
}
