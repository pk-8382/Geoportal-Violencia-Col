import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import type { GeoLayer, LayerItem } from '../core/models/layer.model';
import { GeoDataError } from '../core/models/geo-errors';
import { GeoDataService } from '../core/services/geo-data.service';
import { LayerService } from '../core/services/layer.service';
import { NotificationService } from '../core/services/notification.service';

@Injectable({ providedIn: 'root' })
export class LayerStateService {
  private readonly layersSubject = new BehaviorSubject<LayerItem[]>([]);
  readonly layers$ = this.layersSubject.asObservable();

  constructor(
    private readonly geoData: GeoDataService,
    private readonly layerMap: LayerService,
    private readonly notifications: NotificationService,
  ) {}

  getLayers(): LayerItem[] {
    return this.layersSubject.value;
  }

  setLayersFromCatalog(catalog: GeoLayer[]): void {
    const items: LayerItem[] = [...catalog]
      .sort((a, b) => a.display_order - b.display_order)
      .map((l) => ({
        ...l,
        visible: !!l.is_visible_default,
        loading: false,
        geoJson: null,
      }));
    this.layersSubject.next(items);
    for (const it of items) {
      if (it.visible) {
        void this.ensureLayerOnMap(it.id);
      }
    }
  }

  async toggleVisibility(id: string): Promise<void> {
    const items = this.layersSubject.value;
    const idx = items.findIndex((x) => x.id === id);
    if (idx < 0) return;

    const current = items[idx];
    if (current.visible) {
      this.layerMap.removeFromMap(id);
      this.patchLayer(id, { visible: false, loading: false });
      return;
    }

    await this.ensureLayerOnMap(id);
  }

  private async ensureLayerOnMap(id: string): Promise<void> {
    const items = this.layersSubject.value;
    const idx = items.findIndex((x) => x.id === id);
    if (idx < 0) return;

    let item = items[idx];
    if (item.geoJson) {
      this.patchLayer(id, { visible: true, loading: false });
      item = { ...item, visible: true, loading: false };
      this.layerMap.addToMap(item);
      return;
    }

    this.patchLayer(id, { loading: true });
    try {
      const geoJson = await this.geoData.getLayerGeoJSON(id);
      const updated: LayerItem = { ...items[idx], geoJson, loading: false, visible: true };
      const next = [...items];
      next[idx] = updated;
      this.layersSubject.next(next);
      this.layerMap.addToMap(updated);
    } catch (e) {
      this.patchLayer(id, { loading: false, visible: false });
      const message = e instanceof GeoDataError ? e.message : 'No se pudo cargar la capa';
      this.notifications.error(message);
    }
  }

  private patchLayer(id: string, partial: Partial<LayerItem>): void {
    const next = this.layersSubject.value.map((l) => (l.id === id ? { ...l, ...partial } : l));
    this.layersSubject.next(next);
  }
}
