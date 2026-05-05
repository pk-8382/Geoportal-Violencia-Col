import { Injectable } from '@angular/core';
import type { Feature as GeoFeature, FeatureCollection } from 'geojson';
import * as L from 'leaflet';
import 'leaflet.markercluster';
import type { LayerItem } from '../models/layer.model';
import { MapService } from './map.service';

@Injectable({ providedIn: 'root' })
export class LayerService {
  private readonly registry = new Map<string, L.Layer>();

  constructor(private readonly mapService: MapService) {}

  addToMap(item: LayerItem): void {
    const map = this.mapService.getMap();
    if (!map || !item.geoJson) {
      return;
    }

    this.removeFromMap(item.id);

    const styleFn = (feature: GeoFeature | undefined) => this.applyStyle(item, feature);

    const geoOptions: L.GeoJSONOptions = {
      style: styleFn as L.StyleFunction,
      pointToLayer: (feature, latlng) => L.circleMarker(latlng),
      onEachFeature: (feature, layer) => {
        layer.on('click', (e) => {
          L.DomEvent.stopPropagation(e);
          this.emitClick(item, feature, layer);
        });
      },
    };

    if (this.useMarkerCluster(item.geometry_type, item.geoJson)) {
      const cluster = L.markerClusterGroup();
      const geoJsonLayer = L.geoJSON(item.geoJson, geoOptions);
      geoJsonLayer.eachLayer((ly) => cluster.addLayer(ly as L.Layer));
      cluster.addTo(map);
      this.registry.set(item.id, cluster);
      return;
    }

    const gj = L.geoJSON(item.geoJson, geoOptions);
    gj.addTo(map);
    this.registry.set(item.id, gj);
  }

  removeFromMap(layerId: string): void {
    const map = this.mapService.getMap();
    const layer = this.registry.get(layerId);
    if (map && layer) {
      map.removeLayer(layer);
    }
    this.registry.delete(layerId);
  }

  applyStyle(item: LayerItem, feature?: GeoFeature): L.PathOptions {
    const s = item.style ?? {};
    const fill = s.fillColor ?? s.color ?? '#0e7490';
    const stroke = s.color ?? fill;

    const g = feature?.geometry;
    if (g?.type === 'Point' || g?.type === 'MultiPoint') {
      const weight = Math.max(1.5, s.weight ?? 2.25);
      const circle: L.CircleMarkerOptions = {
        radius: s.radius ?? 8,
        color: '#ffffff',
        weight,
        opacity: 1,
        fillColor: fill,
        fillOpacity: s.fillOpacity ?? 0.94,
      };
      return circle as L.PathOptions;
    }

    return {
      color: stroke,
      weight: s.weight ?? 2,
      opacity: s.opacity ?? 0.9,
      fillColor: fill,
      fillOpacity: s.fillOpacity ?? 0.22,
    };
  }

  private useMarkerCluster(geometryType: string, fc: FeatureCollection): boolean {
    if (geometryType === 'Point' || geometryType === 'MultiPoint') {
      return true;
    }
    if (!fc.features.length) {
      return false;
    }
    return fc.features.every(
      (f) => f.geometry.type === 'Point' || f.geometry.type === 'MultiPoint',
    );
  }

  private emitClick(item: LayerItem, feature: GeoFeature, layer: L.Layer): void {
    const props = (feature.properties ?? {}) as Record<string, unknown>;
    const externalId = String(props['external_id'] ?? feature.id ?? '');
    const bounds = this.boundsForLayer(layer);
    this.mapService.emitFeatureClick({
      layerId: item.id,
      layerName: item.name,
      infoTemplate: item.info_template,
      externalId,
      properties: props,
      bounds,
    });
  }

  private boundsForLayer(layer: L.Layer): L.LatLngBounds {
    if (layer instanceof L.Marker || layer instanceof L.CircleMarker) {
      const ll = layer.getLatLng();
      return L.latLngBounds(ll, ll);
    }
    const withBounds = layer as L.Layer & { getBounds?: () => L.LatLngBounds };
    if (typeof withBounds.getBounds === 'function') {
      return withBounds.getBounds();
    }
    const map = this.mapService.getMap();
    return map?.getBounds() ?? L.latLngBounds([0, 0], [0, 0]);
  }
}
