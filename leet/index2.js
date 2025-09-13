const stock = (arr) => {
  let diff = 0;
  let buy = arr[0];

  let days = [];
  for (let i = 0; i < arr.length - 1; i++) {
    buy = arr[i];
    let j = arr.length - 1;
    while (j > i) {
      if (arr[j] - buy > 0 && arr[j] - buy > diff) {
        diff = arr[j] - buy;
      }
      j--;
    }
  }
  return diff;
};

console.log(stock([7, 6, 4, 3, 1]));
