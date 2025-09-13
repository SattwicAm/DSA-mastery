//smallest and largest
//[3,5,1,8,2] smallest=1,largest=5

const optimum = (arr) => {
  let s = arr[0];
  let l = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < s) s = arr[i];
    if (arr[i] > l) l = arr[i];
  }
  return { smallest: s, largest: l };
};

console.log(optimum([3, 5, 1, 8, 2]));

//reverse the arr i/p=[3,5,1,8,2], o/p=[2,8,1,5,3]
const reverse = (arr) => {
  let i = 0;
  while (arr.length - 1 - i > i || arr.length - 1 - i == i) {
    [arr[i], arr[arr.length - 1 - i]] = [arr[arr.length - 1 - i], arr[i]];
    i++;
  }
  return arr;
};

console.log(reverse([3, 5, 1, 8, 2, 7]));

//Input: arr = [1, 2, 4, 7, 11], target = 9
//Output: true // because 2 + 7 = 9
const targetSum = (arr, target) => {
  let l = arr.length - 1;
  while (arr[l] > target) {
    l--;
  }
  let a = 0;
  let b = l;
  while (a < b) {
    if (arr[a] + arr[b] < target) a++;
    else if (arr[a] + arr[b] > target) b--;
    else if (arr[a] + arr[b] == target) return true;
  }
  return false;
};

console.log(targetSum([1, 2, 4, 7, 11], 9));

//remove duplicate elements from a sorted arr also return length
//Input: [1, 1, 2, 2, 3]
//Output: [1, 2, 3]  (length = 3)

const removeDuplicate = (arr) => {
  let a = 0;
  let b = 0;
  while (b < arr.length) {
    if (arr[a] == arr[b]) b++;
    if (arr[a] != arr[b]) {
      arr[a + 1] = arr[b];
      a++;
      b++;
    }
  }
  while (a < arr.length) {
    arr.pop();
    a++;
  }
  return { array: arr, length: arr.length };
};

console.log(removeDuplicate([1, 1, 2, 2, 3]));

//move all the zeros to the end without using any extra space
//also you cannot change the relative order of nonzero elements
//Input: [0, 1, 0, 3, 12]
//Output: [1, 3, 12, 0, 0]

const moveZerosEnd = (arr) => {
  let a = 0;
  let b = 0;
  while (b < arr.length) {
    if (arr[a] == 0 && arr[b] == 0) b++;
    if (arr[a] != 0 && arr[b] != 0) {
      a++;
      b++;
    }
    if (arr[a] == 0 && arr[b] != 0) {
      [arr[a], arr[b]] = [arr[b], arr[a]];
      a++;
      b++;
    }
  }
  return arr;
};

console.log(moveZerosEnd([0, 1, 0, 3, 12]));

//merging two sorted arrays
//skipped

//Dutch national flag algo
//sort an array with only 0,2,1  Input: [2, 0, 2, 1, 1, 0]
//Output: [0, 0, 1, 1, 2, 2]

//m1
const sortZeroOneTwo = (arr) => {
  let one = 0;
  let two = 0;
  let zero = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == 0) zero++;
    if (arr[i] == 1) one++;
    if (arr[i] == 2) two++;
  }
  let i = 0;
  while (i < zero) {
    arr[i] = 0;
    i++;
  }
  let j = zero;
  while (j < zero + one) {
    arr[j] = 1;
    j++;
  }
  let k = zero + one;
  while (k < arr.length) {
    arr[k] = 2;
    k++;
  }
  return arr;
};

//m2
const sortZeroOneTwo2 = (arr) => {
  let low = 0;
  let mid = 0;
  let high = arr.length - 1;

  while (mid <= high) {
    if (arr[mid] === 0) {
      // Swap with low and move both pointers forward
      [arr[low], arr[mid]] = [arr[mid], arr[low]];
      low++;
      mid++;
    } else if (arr[mid] === 1) {
      // Correct place for 1 → just move mid
      mid++;
    } else {
      // arr[mid] === 2
      // Swap with high and move high backward
      [arr[mid], arr[high]] = [arr[high], arr[mid]];
      high--;
      // mid is not incremented because the swapped value might be 0 or 1
    }
  }

  return arr;
};

console.log(sortZeroOneTwo([2, 0, 2, 1, 1, 0]));

//merging two sorted array with using any extra space

const insert = (arr) => {
  let thing = arr.length - 1;
  while (arr[thing] < arr[thing - 1]) {
    [arr[thing], arr[thing - 1]] = [arr[thing - 1], arr[thing]];
    thing--;
  }
  return arr;
};

const mergeTwoSort = (arr1, arr2) => {
  for (let i = arr2.length - 1; i >= 0; i--) {
    if (arr1[i] > arr2[i]) {
      let Swap = arr1[i];
      arr1[i] = arr2[i];
      arr2[i] = Swap;
      arr1 = insert(arr1);
    }
  }
  return [arr1, arr2];
};

console.log(mergeTwoSort([1, 4, 7, 8, 10], [2, 3, 9]));
