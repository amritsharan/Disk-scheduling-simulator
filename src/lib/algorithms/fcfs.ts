import type { SimulationResult } from '../types';

export function fcfs(requests: number[], head: number): Omit<SimulationResult, 'avgSeekTime' | 'totalSeekTime'> {
  let totalMovement = 0;
  let currentHead = head;
  const seekSequence = [currentHead];

  for (const request of requests) {
    totalMovement += Math.abs(request - currentHead);
    currentHead = request;
    seekSequence.push(currentHead);
  }

  return {
    algorithm: 'FCFS',
    seekSequence,
    totalMovement,
    timeComplexity: 'O(N)',
  };
}
