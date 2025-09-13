const uniqueSubarr = (arr) => {
  let obj = {};
  let s = 0;
  let e = 0;
  let max = 0;
  let count = 1;
  obj[arr[s]] = 1;
  while (e != arr.length) {
    e++;
    if (obj[arr[e]]) {
      obj[arr[e]]++;
    }
    if (!(arr[e] in obj)) {
      obj[arr[e]] = 1;
    }

    while (obj[arr[e]] > 1) {
      obj[arr[s]]--;
      s++;
    }
    /*
    if (obj[arr[e]] = 1){
      obj[arr[s]]--;
      s++;
    }
    why this thing won't work insted we used while loop I don't understand
    */
    if ((obj[arr[e]] = 1)) {
      count = e - s;
      if (count > max) {
        max = count;
      }
    }
  }
  return max;
};

console.log(uniqueSubarr([1, 1, 2, 2, 3, 3, 4, 4]));
