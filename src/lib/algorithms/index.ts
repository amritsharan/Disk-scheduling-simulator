import type { SimulationInput, SimulationResult, Algorithm } from '../types';
import { fcfs } from './fcfs';
import { sstf } from './sstf';
import { scan } from './scan';
import { cscan } from './cscan';
import { look } from './look';
import { clook } from './clook';

const allAlgorithms = {
    FCFS: fcfs,
    SSTF: sstf,
    SCAN: scan,
    "C-SCAN": cscan,
    LOOK: look,
    "C-LOOK": clook,
};

function runSingleSimulation(
    algorithm: Algorithm, 
    requests: number[], 
    initialHead: number, 
    totalTracks: number, 
    direction: 'left' | 'right'
): SimulationResult {
    const algoFn = allAlgorithms[algorithm];
    const result = algoFn(requests, initialHead, totalTracks, direction);
    const numRequests = requests.length;
    const avgSeekTime = numRequests > 0 ? result.totalMovement / numRequests : 0;
    return {
      ...result,
      avgSeekTime: parseFloat(avgSeekTime.toFixed(2)),
      totalSeekTime: result.totalMovement, // 1 track = 1ms
    };
}


export function runSimulations(input: SimulationInput): SimulationResult[] {
  const { requests, initialHead, totalTracks, direction, algorithm } = input;
  
  if (requests.length === 0) {
    return [];
  }

  if (algorithm === 'ALL') {
    return Object.keys(allAlgorithms).map(algoKey => {
        return runSingleSimulation(algoKey as Algorithm, requests, initialHead, totalTracks, direction);
    });
  }

  return [runSingleSimulation(algorithm, requests, initialHead, totalTracks, direction)];
}
