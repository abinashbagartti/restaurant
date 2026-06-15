export interface ExpertiseItem {
  id: string;
  num: string;
  title: string;
  description: string;
  points: string[];
  icon: string;
}

export interface SimulatorOption {
  id: string;
  name: string;
  description: string;
  setupCost: number;
  monthlyCost: number;
  isBaseline?: boolean;
}

export interface SyncDatabaseItem {
  id: string;
  name: string;
  source: string;
  status: 'syncing' | 'idle' | 'warning';
  icon: string;
}

export interface PipelineEvent {
  id: string;
  title: string;
  description: string;
  timeAgo: string;
  status: 'positive' | 'sent' | 'pending';
}
