import type { Feature, Geometry } from 'geojson';

export interface DrawFeature {
  id: string;
  geometry: Geometry;
  feature: Feature<Geometry>;
}
