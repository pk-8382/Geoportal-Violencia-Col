export const environment = {
  production: false,
  supabase: {
    url: 'https://rrhfdiqsuokxxbrgrxoh.supabase.co',
    anonKey:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJyaGZkaXFzdW9reHhicmdyeG9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0Nzk0MTAsImV4cCI6MjA5MzA1NTQxMH0.KKZop7iAAk2CWitqIenKcLl8DvP0NpvIcsHyH9FI-5w',
  },
  map: {
    /** [lat, lng] para Leaflet — ajustar al ámbito de tus capas si hace falta */
    center: [5.0689, -75.5174] as [number, number],
    zoom: 13,
  },
};
