export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.5';
  };
  public: {
    Tables: {
      features: {
        Row: {
          created_at: string;
          external_id: string | null;
          geom: unknown;
          id: number;
          layer_id: string;
          properties: Json;
        };
        Insert: {
          created_at?: string;
          external_id?: string | null;
          geom?: unknown;
          id?: number;
          layer_id: string;
          properties?: Json;
        };
        Update: {
          created_at?: string;
          external_id?: string | null;
          geom?: unknown;
          id?: number;
          layer_id?: string;
          properties?: Json;
        };
        Relationships: [
          {
            foreignKeyName: 'features_layer_id_fkey';
            columns: ['layer_id'];
            isOneToOne: false;
            referencedRelation: 'layers';
            referencedColumns: ['id'];
          },
        ];
      };
      layers: {
        Row: {
          description: string | null;
          display_order: number;
          geometry_type: string;
          id: string;
          info_template: Json;
          name: string;
          style: Json;
        };
        Insert: {
          description?: string | null;
          display_order?: number;
          geometry_type: string;
          id: string;
          info_template?: Json;
          name: string;
          style?: Json;
        };
        Update: {
          description?: string | null;
          display_order?: number;
          geometry_type?: string;
          id?: string;
          info_template?: Json;
          name?: string;
          style?: Json;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      get_feature_by_id: {
        Args: { p_external_id: string; p_layer_id: string };
        Returns: Json;
      };
      get_features_in_bbox: {
        Args: {
          p_layer_id: string;
          p_maxx: number;
          p_maxy: number;
          p_minx: number;
          p_miny: number;
        };
        Returns: Json;
      };
      get_layer_bbox: { Args: { p_layer_id: string }; Returns: Json };
      get_layer_catalog: { Args: never; Returns: Json };
      get_layer_geojson: { Args: { p_layer_id: string }; Returns: Json };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
