import type * as L from 'leaflet';

export interface FeatureClickEvent {
  layerId: string;
  layerName: string;
  infoTemplate: import('./layer.model').InfoTemplateField[] | null;
  externalId: string;
  properties: Record<string, unknown>;
  bounds: L.LatLngBounds;
}
