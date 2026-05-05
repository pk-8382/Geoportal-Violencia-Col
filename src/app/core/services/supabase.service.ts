import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';
import type { Database } from '../models/database.types';

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private readonly client = createClient<Database>(environment.supabase.url, environment.supabase.anonKey);

  getClient(): SupabaseClient<Database> {
    return this.client;
  }
}
