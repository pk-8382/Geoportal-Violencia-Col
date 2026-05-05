import { Injectable } from '@angular/core';
import type { Feature as GeoFeature, Geometry } from 'geojson';
import * as L from 'leaflet';
import 'leaflet-draw';
import { v4 as uuidv4 } from 'uuid';
import length from '@turf/length';
import type { DrawFeature } from '../models/draw-feature.model';
import { DrawStateService } from '../../state/draw.state';
import { MapService } from './map.service';
import { NotificationService } from './notification.service';

@Injectable({ providedIn: 'root' })
export class DrawService {
  private map: L.Map | null = null;
  private drawnItems: L.FeatureGroup | null = null;
  private measureMode = false;

  constructor(
    private readonly mapService: MapService,
    private readonly drawState: DrawStateService,
    private readonly notifications: NotificationService,
  ) {}

  init(map: L.Map): void {
    this.map = map;
    this.drawnItems = new L.FeatureGroup();
    this.drawnItems.addTo(map);

    const drawControl = new L.Control.Draw({
      edit: {
        featureGroup: this.drawnItems,
      },
      draw: {
        marker: {},
        polyline: {
          shapeOptions: {
            color: '#0f766e',
          },
        },
        polygon: {
          shapeOptions: {
            color: '#0f766e',
          },
        },
        circle: false,
        rectangle: false,
        circlemarker: false,
      },
    });
    map.addControl(drawControl);

    map.on(L.Draw.Event.CREATED as unknown as string, (e: L.LeafletEvent & { layer: L.Layer }) => {
      const layer = e.layer;
      if (this.measureMode && layer instanceof L.Polyline) {
        this.handleMeasure(layer);
        this.measureMode = false;
        return;
      }
      this.drawnItems?.addLayer(layer);
      const df = this.toDrawFeature(layer);
      if (df) {
        this.drawState.add(df);
      }
    });
  }

  startMeasure(): void {
    const map = this.map ?? this.mapService.getMap();
    if (!map) return;
    this.measureMode = true;
    this.notifications.info('Trazá una línea en el mapa para medir.');
    new L.Draw.Polyline(map as L.DrawMap, {
      shapeOptions: { color: '#c026d3', weight: 3 },
    }).enable();
  }

  deleteFeature(id: string): void {
    if (!this.drawnItems) return;
    this.drawnItems.eachLayer((ly) => {
      const featId = (ly as L.Layer & { featureId?: string }).featureId;
      if (featId === id) {
        this.drawnItems?.removeLayer(ly);
      }
    });
    this.drawState.remove(id);
  }

  clearAll(): void {
    if (!this.drawnItems) return;
    this.drawnItems.clearLayers();
    this.drawState.clearAll();
  }

  private handleMeasure(line: L.Polyline): void {
    const geo = line.toGeoJSON() as GeoFeature;
    const g = geo.geometry;
    if (g.type !== 'LineString') return;
    const km = length(geo, { units: 'kilometers' });
    this.map?.removeLayer(line);
    this.notifications.info(`Longitud: ${km.toFixed(3)} km`);
  }

  private toDrawFeature(layer: L.Layer): DrawFeature | null {
    const withGeo = layer as L.Layer & { toGeoJSON: () => GeoFeature };
    if (typeof withGeo.toGeoJSON !== 'function') return null;
    const gj = withGeo.toGeoJSON();
    const id = uuidv4();
    (layer as L.Layer & { featureId: string }).featureId = id;
    return {
      id,
      geometry: gj.geometry as Geometry,
      feature: gj,
    };
  }
}
