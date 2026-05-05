import type { InfoTemplateField } from './layer.model';

export interface FeatureInfo {
  layerId: string;
  layerName: string;
  externalId: string;
  properties: Record<string, unknown>;
  infoTemplate: InfoTemplateField[] | null;
}
