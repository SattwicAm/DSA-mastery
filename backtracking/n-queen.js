const boardP = (n) => {
  let arr = []; // ok
  for (let i = 0; i < n; i++) {
    arr[i] = [];
    for (let j = 0; j < n; j++) {
      arr[i][j] = 0;
    }
  }
  return arr;
};

// FIX 1: Put n first so the default for ans can use it.
// FIX 3: Return the found board upward.
// FIX 2: Always pass n in recursive calls.
const queen = (n, row = 0, ans = boardP(n)) => {
  if (row === n) return ans; // base case returns a concrete board

  for (let i = 0; i < n; i++) {
    if (check(ans, row, i, n)) {
      ans[row][i] = 1;
      const solved = queen(n, row + 1, ans); // pass n + capture result
      if (solved) return solved; // propagate solution upward
      ans[row][i] = 0; // backtrack
    }
  }
  return null; // no placement worked in this row
};

// FIX 4 & 5: tighten bounds and avoid pre-increment out-of-range reads.
const check = (ans, row, col, n) => {
  // column up
  for (let i = 0; i < row; i++) {
    if (ans[i][col] === 1) return false;
  }

  // down-right
  let i = row,
    j = col;
  while (i + 1 < n && j + 1 < n) {
    i++;
    j++;
    if (ans[i][j] === 1) return false;
  }

  // up-left
  i = row;
  j = col;
  while (i - 1 >= 0 && j - 1 >= 0) {
    i--;
    j--;
    if (ans[i][j] === 1) return false;
  }

  // up-right
  i = row;
  j = col;
  while (i - 1 >= 0 && j + 1 < n) {
    i--;
    j++;
    if (ans[i][j] === 1) return false;
  }

  // down-left
  i = row;
  j = col;
  while (i + 1 < n && j - 1 >= 0) {
    i++;
    j--;
    if (ans[i][j] === 1) return false;
  }

  return true;
};

// FIX call: new signature
console.log(queen(4));
