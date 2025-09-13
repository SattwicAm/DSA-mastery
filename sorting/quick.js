/*
Example 1:
Input:  N = 5  , Arr[] = {4,1,7,9,3}
Output: 1 3 4 7 9 

Explanation: After sorting the array becomes 1, 3, 4, 7, 9

Example 2:
Input: N = 8 , Arr[] = {4,6,2,5,7,9,1,3}
Output: 1 2 3 4 5 6 7 9
Explanation: After sorting the array becomes 1, 3, 4, 7, 9
*/

const partation = (arr, low, high) => {
  let i = low - 1;
  let pivot = arr[high];
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
};

const quick = (arr, low = 0, high = arr.length - 1) => {
  if (low < high) {
    const pivotIndex = partation(arr, low, high);
    quick(arr, low, pivotIndex - 1); // Left side
    quick(arr, pivotIndex + 1, high); // Right side
  }
  return arr;
};

console.log(quick([4, 2, 1, 6, 7])); // [1, 2, 4, 6, 7]
console.log(quick([10, 7, 8, 9, 1, 5])); // [1, 5, 7, 8, 9, 10]
