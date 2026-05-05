import { Injectable } from '@angular/core';
import * as L from 'leaflet';
import { Observable, Subject } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { FeatureClickEvent } from '../models/map-events';

@Injectable({ providedIn: 'root' })
export class MapService {
  private map: L.Map | null = null;
  private readonly featureClickSubject = new Subject<FeatureClickEvent>();
  readonly featureClick$: Observable<FeatureClickEvent> = this.featureClickSubject.asObservable();

  initMap(el: HTMLElement | string): L.Map {
    this.fixDefaultIcons();

    const center = environment.map.center;
    const map = L.map(el).setView(center, environment.map.zoom);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    }).addTo(map);

    this.map = map;
    return map;
  }

  getMap(): L.Map | null {
    return this.map;
  }

  setView(center: L.LatLngExpression, zoom: number): void {
    this.map?.setView(center, zoom);
  }

  fitBounds(bounds: L.LatLngBoundsExpression, options?: L.FitBoundsOptions): void {
    this.map?.fitBounds(bounds, { padding: [40, 40], maxZoom: 17, ...options });
  }

  emitFeatureClick(evt: FeatureClickEvent): void {
    this.featureClickSubject.next(evt);
  }

  private fixDefaultIcons(): void {
    const base = 'assets/leaflet/';
    const DefaultIcon = L.Icon.Default.prototype as unknown as { _getIconUrl?: string };
    delete DefaultIcon._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: `${base}marker-icon-2x.png`,
      iconUrl: `${base}marker-icon.png`,
      shadowUrl: `${base}marker-shadow.png`,
    });
  }
}
