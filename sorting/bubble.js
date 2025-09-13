/*
push the maximum to the last by swapping adjecent element 
Example 1:
Input: N = 6, array[] = {13,46,24,52,20,9}
Output: 9,13,20,24,46,52
Explanation: After sorting we get 9,13,20,24,46,52


Input: N = 5, array[] = {5,4,3,2,1}
Output: 1,2,3,4,5
Explanation: After sorting we get 1,2,3,4,5
*/

const bubble = (arr) => {
  for (let j = arr.length - 1; j > 0; j--) {
    let end = j;
    let i = 0;
    while (i < end) {
      if (arr[i + 1] < arr[i]) {
        [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
      }
      i++;
    }
  }
  return arr;
};
console.log(bubble([13, 46, 24, 52, 20, 9]));
console.log(bubble([5, 4, 3, 2, 1]));
