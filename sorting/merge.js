/*
idea is to divide and merge
Example 1:
Input: N=5, arr[]={4,2,1,6,7}
Output: 1,2,4,6,7,


Example 2:
Input: N=7,arr[]={3,2,8,5,1,4,23}
Output: 1,2,3,4,5,8,23
*/

const merge = (arrL, arrR) => {
  let l = 0;
  let r = 0;
  let arr = [];
  while (l != arrL.length && r != arrR.length) {
    if (arrL[l] < arrR[r]) {
      arr.push(arrL[l]);
      l++;
    } else {
      arr.push(arrR[r]);
      r++;
    }
  }
  if (l != arrL.length) {
    for (let i = l; i < arrL.length; i++) {
      arr.push(arrL[i]);
    }
  }
  if (r != arrR.length) {
    for (let i = r; i < arrR.length; i++) {
      arr.push(arrR[i]);
    }
  }
  return arr;
};

const sort = (arr) => {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);

  const arrL = sort(arr.slice(0, mid));
  const arrR = sort(arr.slice(mid));

  arr = merge(arrL, arrR);
  return arr;
};

console.log(sort([4, 2, 1, 6, 7]));
console.log(sort([3, 2, 8, 5, 1, 4, 23]));
