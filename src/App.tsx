import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Settings2, 
  ChevronRight, 
  Code2, 
  Info,
  BarChart3,
  Search,
  Layers,
  Zap
} from 'lucide-react';
import { SORTING_ALGORITHMS, SEARCHING_ALGORITHMS } from './constants';
import { AlgorithmType, VisualizerState } from './types';

const INITIAL_ARRAY_SIZE = 20;
const MIN_SPEED = 10;
const MAX_SPEED = 1000;

export default function App() {
  const [algorithmType, setAlgorithmType] = useState<AlgorithmType>('sorting');
  const [selectedAlgo, setSelectedAlgo] = useState<string>('bubble');
  const [arraySize, setArraySize] = useState(INITIAL_ARRAY_SIZE);
  const [speed, setSpeed] = useState(400);
  const [isRunning, setIsRunning] = useState(false);
  const [state, setState] = useState<VisualizerState>({
    array: [],
    comparing: [],
    swapping: [],
    sorted: [],
    found: null,
    pivot: null,
    left: null,
    right: null,
  });

  const isRunningRef = useRef(isRunning);
  const speedRef = useRef(speed);

  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  const generateArray = useCallback(() => {
    const newArray = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 90) + 10);
    setState({
      array: newArray,
      comparing: [],
      swapping: [],
      sorted: [],
      found: null,
      pivot: null,
      left: null,
      right: null,
    });
    setIsRunning(false);
    isRunningRef.current = false;
  }, [arraySize]);

  useEffect(() => {
    generateArray();
  }, [generateArray]);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, MAX_SPEED - ms));

  // --- Sorting Algorithms ---

  const bubbleSort = async () => {
    const arr = [...state.array];
    const n = arr.length;
    const sortedIndices: number[] = [];

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!isRunningRef.current) return;

        setState(prev => ({ ...prev, comparing: [j, j + 1], swapping: [] }));
        await sleep(speedRef.current);

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setState(prev => ({ ...prev, array: [...arr], swapping: [j, j + 1] }));
          await sleep(speedRef.current);
        }
      }
      sortedIndices.push(n - i - 1);
      setState(prev => ({ ...prev, sorted: [...sortedIndices] }));
    }
    setIsRunning(false);
  };

  const selectionSort = async () => {
    const arr = [...state.array];
    const n = arr.length;
    const sortedIndices: number[] = [];

    for (let i = 0; i < n; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        if (!isRunningRef.current) return;
        setState(prev => ({ ...prev, comparing: [minIdx, j], swapping: [] }));
        await sleep(speedRef.current);

        if (arr[j] < arr[minIdx]) {
          minIdx = j;
        }
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setState(prev => ({ ...prev, array: [...arr], swapping: [i, minIdx] }));
        await sleep(speedRef.current);
      }
      sortedIndices.push(i);
      setState(prev => ({ ...prev, sorted: [...sortedIndices] }));
    }
    setIsRunning(false);
  };

  const quickSort = async () => {
    const arr = [...state.array];
    const sortedIndices: number[] = [];

    const partition = async (low: number, high: number) => {
      const pivot = arr[high];
      setState(prev => ({ ...prev, pivot: high }));
      let i = low - 1;

      for (let j = low; j < high; j++) {
        if (!isRunningRef.current) return -1;
        setState(prev => ({ ...prev, comparing: [j, high], left: low, right: high }));
        await sleep(speedRef.current);

        if (arr[j] < pivot) {
          i++;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setState(prev => ({ ...prev, array: [...arr], swapping: [i, j] }));
          await sleep(speedRef.current);
        }
      }
      [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
      setState(prev => ({ ...prev, array: [...arr], swapping: [i + 1, high] }));
      await sleep(speedRef.current);
      return i + 1;
    };

    const sort = async (low: number, high: number) => {
      if (!isRunningRef.current) return;
      if (low < high) {
        const pi = await partition(low, high);
        if (pi === -1) return;
        await sort(low, pi - 1);
        await sort(pi + 1, high);
      } else if (low === high) {
        sortedIndices.push(low);
        setState(prev => ({ ...prev, sorted: [...prev.sorted, low] }));
      }
    };

    await sort(0, arr.length - 1);
    setState(prev => ({ ...prev, sorted: Array.from({ length: arr.length }, (_, i) => i), pivot: null }));
    setIsRunning(false);
  };

  // --- Searching Algorithms ---

  const linearSearch = async () => {
    const arr = state.array;
    const target = arr[Math.floor(Math.random() * arr.length)]; // Random target from array for demo
    
    for (let i = 0; i < arr.length; i++) {
      if (!isRunningRef.current) return;
      setState(prev => ({ ...prev, comparing: [i] }));
      await sleep(speedRef.current);

      if (arr[i] === target) {
        setState(prev => ({ ...prev, found: i, comparing: [] }));
        setIsRunning(false);
        return;
      }
    }
    setIsRunning(false);
  };

  const binarySearch = async () => {
    // Binary search requires sorted array
    const arr = [...state.array].sort((a, b) => a - b);
    setState(prev => ({ ...prev, array: arr, sorted: Array.from({ length: arr.length }, (_, i) => i) }));
    await sleep(speedRef.current);

    const target = arr[Math.floor(Math.random() * arr.length)];
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
      if (!isRunningRef.current) return;
      const mid = Math.floor((left + right) / 2);
      setState(prev => ({ ...prev, comparing: [mid], left, right }));
      await sleep(speedRef.current);

      if (arr[mid] === target) {
        setState(prev => ({ ...prev, found: mid, comparing: [] }));
        setIsRunning(false);
        return;
      }

      if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    setIsRunning(false);
  };

  const handleStart = () => {
    if (isRunning) {
      setIsRunning(false);
      isRunningRef.current = false;
      return;
    }

    setIsRunning(true);
    isRunningRef.current = true;
    setState(prev => ({ ...prev, sorted: [], found: null, comparing: [], swapping: [] }));

    if (algorithmType === 'sorting') {
      if (selectedAlgo === 'bubble') bubbleSort();
      if (selectedAlgo === 'selection') selectionSort();
      if (selectedAlgo === 'quick') quickSort();
    } else if (algorithmType === 'searching') {
      if (selectedAlgo === 'linear') linearSearch();
      if (selectedAlgo === 'binary') binarySearch();
    }
  };

  const currentAlgoInfo = algorithmType === 'sorting' 
    ? SORTING_ALGORITHMS[selectedAlgo] 
    : SEARCHING_ALGORITHMS[selectedAlgo];

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-zinc-100 selection:bg-emerald-500/30">
      {/* Header */}
      <header className="border-b border-zinc-800/50 bg-zinc-900/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">AlgoLens</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-semibold">DSA Visualizer</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-zinc-800/50 p-1 rounded-xl border border-zinc-700/30">
            <button 
              onClick={() => { setAlgorithmType('sorting'); setSelectedAlgo('bubble'); }}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${algorithmType === 'sorting' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              <BarChart3 className="w-4 h-4 inline-block mr-2" />
              Sorting
            </button>
            <button 
              onClick={() => { setAlgorithmType('searching'); setSelectedAlgo('linear'); }}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${algorithmType === 'searching' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-400 hover:text-zinc-200'}`}
            >
              <Search className="w-4 h-4 inline-block mr-2" />
              Searching
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white transition-colors">
              <Code2 className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Visualizer */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Stage */}
          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-3xl p-8 flex flex-col min-h-[400px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            
            <div className="flex-1 flex items-end justify-center gap-1 md:gap-2">
              {state.array.map((value, idx) => {
                const isComparing = state.comparing.includes(idx);
                const isSwapping = state.swapping.includes(idx);
                const isSorted = state.sorted.includes(idx);
                const isFound = state.found === idx;
                const isPivot = state.pivot === idx;
                const isInRange = state.left !== null && state.right !== null && idx >= state.left && idx <= state.right;

                return (
                  <motion.div
                    key={idx}
                    layout
                    initial={{ height: 0 }}
                    animate={{ height: `${value}%` }}
                    className={`
                      w-full max-w-[40px] rounded-t-lg relative transition-colors duration-200
                      ${isFound ? 'bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.4)]' : 
                        isPivot ? 'bg-purple-500' :
                        isSwapping ? 'bg-rose-500' : 
                        isComparing ? 'bg-emerald-400' : 
                        isSorted ? 'bg-emerald-600/40' : 
                        isInRange ? 'bg-zinc-700' : 'bg-zinc-800'}
                    `}
                  >
                    {arraySize <= 25 && (
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono text-zinc-500">
                        {value}
                      </span>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Status Overlay */}
            <div className="mt-8 flex items-center justify-between text-xs font-mono text-zinc-500 border-t border-zinc-800/50 pt-4">
              <div className="flex gap-4">
                <span className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" /> Comparing
                </span>
                <span className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-rose-500" /> Swapping
                </span>
                <span className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-600/40" /> Sorted
                </span>
              </div>
              <div>
                {isRunning ? 'Algorithm Running...' : 'Ready'}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-3xl p-6 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <button
                onClick={handleStart}
                className={`
                  w-14 h-14 rounded-2xl flex items-center justify-center transition-all
                  ${isRunning 
                    ? 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20' 
                    : 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-500/20'}
                `}
              >
                {isRunning ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
              </button>
              <button
                onClick={generateArray}
                disabled={isRunning}
                className="w-14 h-14 rounded-2xl bg-zinc-800 text-zinc-400 flex items-center justify-center hover:bg-zinc-700 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RotateCcw className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-1 flex-wrap gap-8 items-center">
              <div className="flex-1 min-w-[150px]">
                <div className="flex justify-between mb-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Speed</label>
                  <span className="text-[10px] font-mono text-emerald-500">{speed}ms</span>
                </div>
                <input
                  type="range"
                  min={MIN_SPEED}
                  max={MAX_SPEED}
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              <div className="flex-1 min-w-[150px]">
                <div className="flex justify-between mb-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Array Size</label>
                  <span className="text-[10px] font-mono text-emerald-500">{arraySize}</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={arraySize}
                  disabled={isRunning}
                  onChange={(e) => setArraySize(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 disabled:opacity-50"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Info & Code */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Algorithm Selection */}
          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-3xl p-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center gap-2">
              <Settings2 className="w-3.5 h-3.5" />
              Select Algorithm
            </h3>
            <div className="space-y-2">
              {Object.entries(algorithmType === 'sorting' ? SORTING_ALGORITHMS : SEARCHING_ALGORITHMS).map(([key, info]) => (
                <button
                  key={key}
                  onClick={() => setSelectedAlgo(key)}
                  disabled={isRunning}
                  className={`
                    w-full px-4 py-3 rounded-xl text-left text-sm font-medium transition-all flex items-center justify-between group
                    ${selectedAlgo === key 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200 border border-transparent'}
                  `}
                >
                  {info.name}
                  <ChevronRight className={`w-4 h-4 transition-transform ${selectedAlgo === key ? 'translate-x-0' : '-translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Algorithm Info */}
          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Info className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold text-white">{currentAlgoInfo.name}</h3>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              {currentAlgoInfo.description}
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-zinc-800/30 rounded-2xl p-3 border border-zinc-700/30">
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Time</p>
                <p className="text-sm font-mono text-emerald-400">{currentAlgoInfo.complexity.time}</p>
              </div>
              <div className="bg-zinc-800/30 rounded-2xl p-3 border border-zinc-700/30">
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Space</p>
                <p className="text-sm font-mono text-emerald-400">{currentAlgoInfo.complexity.space}</p>
              </div>
            </div>
          </div>

          {/* Code Snippet */}
          <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-3xl p-6 flex-1 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-emerald-500" />
                <h3 className="text-sm font-bold text-white">Implementation</h3>
              </div>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-zinc-700" />
                <div className="w-2 h-2 rounded-full bg-zinc-700" />
                <div className="w-2 h-2 rounded-full bg-zinc-700" />
              </div>
            </div>
            <div className="bg-black/40 rounded-2xl p-4 font-mono text-[11px] text-zinc-400 overflow-auto flex-1 custom-scrollbar">
              <pre>
                <code>{currentAlgoInfo.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800/50 py-6 bg-zinc-900/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">
            Built with React, Tailwind CSS, and Motion.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold">Interactive Learning</span>
            <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold">Real-time Animation</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
