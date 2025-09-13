//max sum of a subarray of length=k
/*
Input: arr = [2, 1, 5, 1, 3, 2], k = 3
Output: 9
Explanation: Subarray [5, 1, 3] has the max sum = 9
*/

const maxSumSubArray = (arr, k) => {
  let max = 0;
  let sum = 0;
  let i = 0;
  while (i <= arr.length - k) {
    for (let j = i; j <= i + k - 1; j++) {
      sum = sum + arr[j];
    }
    if (sum > max) {
      max = sum;
      sum = 0;
      i++;
    } else {
      sum = 0;
      i++;
    }
  }
  return max;
};

const maxSumSubArray2 = (arr, k) => {
  let max = 0;
  let sum = 0;
  let i = 0;
  for (let j = 0; j < k; j++) {
    sum = sum + arr[j];
  }
  if (k == arr.length) return sum;
  while (i <= arr.length - k) {
    sum = sum - arr[i] + arr[i + k];
    if (sum > max) max = sum;
    i++;
  }
  return max;
};

console.log(maxSumSubArray([2, 1, 5, 1, 3, 2], 3));
console.log(maxSumSubArray2([1, 2, 3], 3));

//Longest Subarray with Sum K (Positive Numbers Only)
/*

Input: arr = [1, 2, 1, 0, 1, 1, 0], K = 4  
Output: 5  
Explanation: Longest subarray = [1, 2, 1, 0, 1]

*/
/*
const LongestSubArr = (arr, k) => {
  let sum = 0;
  let i = 0;
  let length = 0;
  while (sum < k) {
    sum = sum + arr[i];
    i++;
  }

  if (sum == k) length = i + 1;
  let a = 0;
  while (i < arr.length) {
    if (sum == k && length < i - a + 1) length = i - a + 1;
    if (sum > k) {
      sum = sum - arr[a];
      a++;
    }
    sum = sum + arr[i + 1];
    i++;
  }
  return length;
};
*/

const LongestSubArr = (arr, k) => {
  let sum = 0;
  let i = 0;
  let a = 0;
  let length = 0;

  while (i < arr.length) {
    sum += arr[i];

    // shrink from left while sum > k
    while (sum > k) {
      sum -= arr[a];
      a++;
    }

    // update max length if sum == k
    if (sum === k) {
      length = Math.max(length, i - a + 1);
    }

    i++;
  }

  return length;
};

console.log(LongestSubArr([1, 2, 1, 0, 1, 1, 0], 4)); // ✅ 4
console.log(LongestSubArr([2, 1, 2], 5)); // ✅ 3
console.log(LongestSubArr([1, 1, 1, 1], 10)); // ✅ 0
console.log(LongestSubArr([1, 1, 1, 1, 1, 1, 1], 3));
