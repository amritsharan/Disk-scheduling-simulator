export type Algorithm =
  | 'FCFS'
  | 'SSTF'
  | 'SCAN'
  | 'C-SCAN'
  | 'LOOK'
  | 'C-LOOK';

export type Direction = 'left' | 'right';

export type SimulationMode =
  | 'low'
  | 'high'
  | 'clustered'
  | 'random';

export type SimulationInput = {
  totalTracks: number;
  requests: number[];
  initialHead: number;
  direction: Direction;
  algorithm: Algorithm | 'ALL';
};

export type SimulationResult = {
  algorithm: Algorithm;
  seekSequence: number[];
  totalMovement: number;
  avgSeekTime: number;
  totalSeekTime: number;
  timeComplexity: string;
};

export type LoginHistory = {
  id: string;
  timestamp: Date;
  userAgent: string;
};
