export type AlgorithmType = 'sorting' | 'searching' | 'linked-list' | 'tree';

export interface VisualizerState {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  found: number | null;
  pivot: number | null;
  left: number | null;
  right: number | null;
}

export interface AlgorithmInfo {
  name: string;
  description: string;
  complexity: {
    time: string;
    space: string;
  };
  code: string;
}
