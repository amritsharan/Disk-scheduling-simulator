import { SimulationMode } from './types';

function generateRandom(count: number, maxTrack: number): number[] {
  const requests = new Set<number>();
  while (requests.size < count) {
    requests.add(Math.floor(Math.random() * maxTrack));
  }
  return Array.from(requests);
}

function generateClustered(count: number, maxTrack: number): number[] {
  const requests = new Set<number>();
  const numClusters = Math.max(2, Math.floor(count / 10));
  const clusterCenters = Array.from({ length: numClusters }, () => Math.floor(Math.random() * maxTrack));
  
  while (requests.size < count) {
    const center = clusterCenters[Math.floor(Math.random() * numClusters)];
    const range = Math.floor(maxTrack / 10);
    const request = Math.min(maxTrack - 1, Math.max(0, center + Math.floor((Math.random() - 0.5) * range)));
    requests.add(request);
  }
  return Array.from(requests);
}

export function generateRequests(mode: SimulationMode, maxTrack: number): number[] {
  switch (mode) {
    case 'low':
      return generateRandom(10, maxTrack);
    case 'high':
      return generateRandom(Math.min(100, maxTrack - 1), maxTrack);
    case 'clustered':
      return generateClustered(50, maxTrack);
    case 'random':
      return generateRandom(50, maxTrack);
    default:
      return [];
  }
}
