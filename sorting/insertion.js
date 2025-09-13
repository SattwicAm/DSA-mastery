/*
Example 1:
idea is hold the current element and place it in the correct position by reverse itteration and swaping

Input: N = 6, array[] = {13,46,24,52,20,9}
Output: 9,13,20,24,46,52
Explanation: After sorting the array is: 9, 13, 20, 24, 46, 52

Example 2:
Input: N=5, array[] = {5,4,3,2,1}
Output: 1,2,3,4,5
Explanation: After sorting the array is: 1, 2, 3, 4, 5
*/

const insertation = (arr) => {
  for (let i = 1; i < arr.length; i++) {
    let u = i;
    let s = i - 1;
    while (arr[s] > arr[u] && s >= 0) {
      [arr[s], arr[u]] = [arr[u], arr[s]];
      s--;
      u--;
    }
  }
  return arr;
};

console.log(insertation([13, 46, 24, 52, 20, 9]));
console.log(insertation([5, 4, 3, 2, 1]));
