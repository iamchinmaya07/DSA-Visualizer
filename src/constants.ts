import { AlgorithmInfo } from './types';

export const SORTING_ALGORITHMS: Record<string, AlgorithmInfo> = {
  bubble: {
    name: 'Bubble Sort',
    description: 'A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    complexity: {
      time: 'O(n²)',
      space: 'O(1)',
    },
    code: `function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
}`,
  },
  selection: {
    name: 'Selection Sort',
    description: 'An in-place comparison sorting algorithm. It has O(n²) time complexity, making it inefficient on large lists, and generally performs worse than the similar insertion sort.',
    complexity: {
      time: 'O(n²)',
      space: 'O(1)',
    },
    code: `function selectionSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    let min = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[min]) min = j;
    }
    [arr[i], arr[min]] = [arr[min], arr[i]];
  }
}`,
  },
  quick: {
    name: 'Quick Sort',
    description: 'An efficient, general-purpose sorting algorithm. It is a divide-and-conquer algorithm that works by selecting a "pivot" element and partitioning the other elements into two sub-arrays.',
    complexity: {
      time: 'O(n log n)',
      space: 'O(log n)',
    },
    code: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[arr.length - 1];
  const left = [], right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}`,
  },
};

export const SEARCHING_ALGORITHMS: Record<string, AlgorithmInfo> = {
  linear: {
    name: 'Linear Search',
    description: 'A simple search algorithm that checks every element in the list until a match is found or the whole list has been searched.',
    complexity: {
      time: 'O(n)',
      space: 'O(1)',
    },
    code: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}`,
  },
  binary: {
    name: 'Binary Search',
    description: 'A search algorithm that finds the position of a target value within a sorted array. It compares the target value to the middle element of the array.',
    complexity: {
      time: 'O(log n)',
      space: 'O(1)',
    },
    code: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
  },
};
