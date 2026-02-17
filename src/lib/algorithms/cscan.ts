import type { Direction, SimulationResult } from '../types';

export function cscan(requests: number[], head: number, totalTracks: number, direction: Direction): Omit<SimulationResult, 'avgSeekTime' | 'totalSeekTime'> {
  let totalMovement = 0;
  const seekSequence = [head];
  const sortedRequests = [...requests].sort((a, b) => a - b);
  
  const left = sortedRequests.filter(r => r < head);
  const right = sortedRequests.filter(r => r >= head);

  let tempSequence: number[] = [];

  if (direction === 'right') {
    tempSequence.push(...right);
    if (left.length > 0) {
      if (right.length === 0 || right[right.length-1] !== totalTracks - 1) {
        tempSequence.push(totalTracks - 1);
      }
      tempSequence.push(0);
    }
    tempSequence.push(...left);
  } else { // direction 'left'
    tempSequence.push(...left.reverse());
    if (right.length > 0) {
       if (left.length === 0 || left[0] !== 0) {
        tempSequence.push(0);
      }
      tempSequence.push(totalTracks - 1);
    }
    tempSequence.push(...right.reverse());
  }

  seekSequence.push(...tempSequence);

  for (let i = 0; i < seekSequence.length - 1; i++) {
    totalMovement += Math.abs(seekSequence[i+1] - seekSequence[i]);
  }

  return {
    algorithm: 'C-SCAN',
    seekSequence: seekSequence,
    totalMovement,
    timeComplexity: 'O(N log N)',
  };
}
