
export interface Hen {
  id: string;
  name: string;
  breed: string;
  avatar_url: string;
  created_at: number;
}

export interface EggLog {
  id: string;
  hen_id: string;
  weight: number | null;
  timestamp: number;
}

export type ViewType = 'house' | 'manager' | 'stats';

export interface DailyStat {
  date: string;
  count: number;
  avgWeight: number;
}
