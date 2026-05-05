import type { FeatureCollection } from 'geojson';

/** Valores típicos; la BD puede usar p. ej. `Geometry`. */
export type LayerGeometryType = 'Point' | 'LineString' | 'Polygon' | 'Geometry' | (string & {});

export interface LayerStyle {
  color?: string;
  weight?: number;
  opacity?: number;
  fillColor?: string;
  fillOpacity?: number;
  /** Radio en px del `CircleMarker` para geometrías punto. */
  radius?: number;
}

export interface InfoTemplateField {
  key: string;
  label?: string;
}

/** Mirrors table `layers` (snake_case from PostgREST). */
export interface GeoLayer {
  id: string;
  name: string;
  description: string | null;
  geometry_type: LayerGeometryType;
  style: LayerStyle;
  info_template: InfoTemplateField[] | null;
  min_zoom: number;
  is_visible_default: boolean;
  display_order: number;
  created_at?: string;
}

export interface LayerItem extends GeoLayer {
  visible: boolean;
  loading: boolean;
  geoJson: FeatureCollection | null;
}
