import type { SimulationResult } from '../types';

export function sstf(requests: number[], head: number): Omit<SimulationResult, 'avgSeekTime' | 'totalSeekTime'> {
  let totalMovement = 0;
  let currentHead = head;
  const seekSequence = [currentHead];
  const remainingRequests = [...requests];

  while (remainingRequests.length > 0) {
    let nearestRequestIndex = -1;
    let shortestDistance = Infinity;

    for (let i = 0; i < remainingRequests.length; i++) {
      const distance = Math.abs(remainingRequests[i] - currentHead);
      if (distance < shortestDistance) {
        shortestDistance = distance;
        nearestRequestIndex = i;
      }
    }

    const nextRequest = remainingRequests[nearestRequestIndex];
    totalMovement += shortestDistance;
    currentHead = nextRequest;
    seekSequence.push(currentHead);
    remainingRequests.splice(nearestRequestIndex, 1);
  }

  return {
    algorithm: 'SSTF',
    seekSequence,
    totalMovement,
    timeComplexity: 'O(N^2)',
  };
}
