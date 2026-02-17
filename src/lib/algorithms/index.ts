import type { SimulationInput, SimulationResult } from '../types';
import { fcfs } from './fcfs';
import { sstf } from './sstf';
import { scan } from './scan';
import { cscan } from './cscan';
import { look } from './look';
import { clook } from './clook';

export function runAllSimulations(input: SimulationInput): SimulationResult[] {
  const { requests, initialHead, totalTracks, direction } = input;
  const numRequests = requests.length;

  if (numRequests === 0) {
    return [];
  }

  const algorithms = [
    fcfs,
    sstf,
    scan,
    cscan,
    look,
    clook,
  ];

  const results = algorithms.map(algoFn => {
    const result = algoFn(requests, initialHead, totalTracks, direction);
    const avgSeekTime = result.totalMovement / numRequests;
    return {
      ...result,
      avgSeekTime: parseFloat(avgSeekTime.toFixed(2)),
      totalSeekTime: result.totalMovement, // 1 track = 1ms
    };
  });

  return results;
}
