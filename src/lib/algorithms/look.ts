import type { Direction, SimulationResult } from '../types';

export function look(requests: number[], head: number, _: number, direction: Direction): Omit<SimulationResult, 'avgSeekTime' | 'totalSeekTime'> {
  let totalMovement = 0;
  const seekSequence = [head];
  const sortedRequests = [...requests].sort((a, b) => a - b);
  
  const left = sortedRequests.filter(r => r < head);
  const right = sortedRequests.filter(r => r >= head);

  let tempSequence: number[] = [];

  if (direction === 'right') {
    tempSequence.push(...right);
    tempSequence.push(...left.reverse());
  } else { // direction 'left'
    tempSequence.push(...left.reverse());
    tempSequence.push(...right);
  }
  
  seekSequence.push(...tempSequence);
  
  for (let i = 0; i < seekSequence.length - 1; i++) {
    totalMovement += Math.abs(seekSequence[i+1] - seekSequence[i]);
  }

  return {
    algorithm: 'LOOK',
    seekSequence: seekSequence,
    totalMovement,
    timeComplexity: 'O(N log N)',
  };
}
