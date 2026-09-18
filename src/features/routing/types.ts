export interface Route {
  id: string;
  origin: string; // City id
  destination: string; // City id
  origin_name: string;
  destination_name: string;
  label: string;
  name: string;
  distance_km: string | null;
  estimated_duration_minutes: number | null;
  is_active: boolean;
  created_at: string;
}

export interface CreateRouteInput {
  origin: string;
  destination: string;
  name?: string;
}