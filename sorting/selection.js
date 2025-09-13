/*  Easyyy
Example 1:
Input: N = 6, array[] = {13,46,24,52,20,9}
Output: 9,13,20,24,46,52
Explanation: After sorting the array is: 9, 13, 20, 24, 46, 52

Example 2:
Input: N=5, array[] = {5,4,3,2,1}
Output: 1,2,3,4,5
Explanation: After sorting the array is: 1, 2, 3, 4, 5
*/

const selection = (arr) => {
  for (let i = 0; i < arr.length - 1; i++) {
    let smallest = i;
    let j = i;
    while (j < arr.length) {
      if (arr[j] < arr[smallest]) {
        smallest = j;
      }
      j++;
    }
    let temp = arr[i];
    arr[i] = arr[smallest];
    arr[smallest] = temp;
  }
  return arr;
};
console.log(selection([13, 46, 24, 52, 20, 9]));
console.log(selection([5, 4, 3, 2, 1]));
