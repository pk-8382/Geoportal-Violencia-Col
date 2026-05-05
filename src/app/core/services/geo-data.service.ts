import { Injectable } from '@angular/core';
import type { Feature, FeatureCollection } from 'geojson';
import { GeoDataError } from '../models/geo-errors';
import type { GeoLayer } from '../models/layer.model';
import { SupabaseService } from './supabase.service';

export type BBox = [number, number, number, number];

@Injectable({ providedIn: 'root' })
export class GeoDataService {
  constructor(private readonly supabase: SupabaseService) {}

  async getLayerCatalog(): Promise<GeoLayer[]> {
    const { data, error } = await this.supabase.getClient().rpc('get_layer_catalog');
    if (error) {
      throw new GeoDataError(error.message, error.code);
    }
    const rows = this.normalizeCatalogRows(data);
    return rows.map((r) => this.mapGeoLayer(r));
  }

  async getLayerGeoJSON(layerId: string): Promise<FeatureCollection> {
    const { data, error } = await this.supabase.getClient().rpc('get_layer_geojson', {
      p_layer_id: layerId,
    });
    if (error) {
      throw new GeoDataError(error.message, error.code);
    }
    return data as unknown as FeatureCollection;
  }

  async getLayerBbox(layerId: string): Promise<BBox> {
    const { data, error } = await this.supabase.getClient().rpc('get_layer_bbox', {
      p_layer_id: layerId,
    });
    if (error) {
      throw new GeoDataError(error.message, error.code);
    }
    const box = data as number[] | null;
    if (!box || box.length !== 4) {
      throw new GeoDataError('Invalid bbox payload');
    }
    return box as unknown as BBox;
  }

  async getFeature(layerId: string, externalId: string): Promise<Feature> {
    const { data, error } = await this.supabase.getClient().rpc('get_feature_by_id', {
      p_layer_id: layerId,
      p_external_id: externalId,
    });
    if (error) {
      throw new GeoDataError(error.message, error.code);
    }
    return data as unknown as Feature;
  }

  /** PostgREST devuelve el `jsonb` del catálogo como arreglo en el cliente. */
  private normalizeCatalogRows(data: unknown): unknown[] {
    return Array.isArray(data) ? data : [];
  }

  private mapGeoLayer(row: unknown): GeoLayer {
    const r = row as Record<string, unknown>;
    return {
      id: String(r['id'] ?? ''),
      name: String(r['name'] ?? ''),
      description: (r['description'] as string | null) ?? null,
      geometry_type: String(r['geometry_type'] ?? 'Geometry') as GeoLayer['geometry_type'],
      style: (r['style'] as GeoLayer['style']) ?? {},
      info_template: (r['info_template'] as GeoLayer['info_template']) ?? null,
      min_zoom: Number(r['min_zoom'] ?? 0),
      is_visible_default: Boolean(r['is_visible_default']),
      display_order: Number(r['display_order'] ?? 0),
      created_at: r['created_at'] as string | undefined,
    };
  }
}
