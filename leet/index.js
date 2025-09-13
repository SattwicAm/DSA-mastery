const stuff = (arr) => {
  let obj = {};
  for (let i = 0; i < arr.length; i++) {
    if (!obj[arr[i]]) {
      obj[arr[i]] = 1;
    } else {
      obj[arr[i]]++;
    }
  }
  let newArr = [];
  Object.keys(obj).map((key) => {
    newArr.push(key);
  });
  return [newArr, newArr.length];
};

console.log(stuff([1, 1, 2]));
