const subsetUnique = (arr, ans = [], i = 0) => {
  if (i == arr.length) {
    console.log(ans);
    return;
  }
  ans.push(arr[i]); //inc
  subsetUnique(arr, ans, i + 1); //calling the next element
  ans.pop();
  subsetUnique(arr, ans, i + 1);
};

subsetUnique([1, 2, 3, 4]);

//same as the above question just with repeating elements
const subset = (arr, res = [], i = 0) => {
  if (i === arr.length) {
    console.log(res);
    return;
  }
  // Include current element
  res.push(arr[i]);
  subset(arr, res, i + 1);

  // Exclude current element
  res.pop();
  let idx = i + 1;
  while (idx < arr.length && arr[idx] === arr[idx - 1]) {
    idx++;
  }
  subset(arr, res, idx);
};

subset([1, 2, 2]);

//permutation

const permutation = (arr, i = 0) => {
  if (i == arr.length - 1) {
    console.log(arr);
    return;
  }

  for (let j = i /* not j=0 */; j < arr.length; j++) {
    [arr[j], arr[i]] = [arr[i], arr[j]];
    permutation(arr, i + 1);
    [arr[j], arr[i]] = [arr[i], arr[j]];
  }
};

permutation([1, 2, 3]);

//n-queens

// Build an n x n board filled with 0s (unchanged)
const boardP = (n) => {
  const board = [];
  for (let i = 0; i < n; i++) {
    board[i] = [];
    for (let j = 0; j < n; j++) board[i][j] = 0;
  }
  return board;
};

// FIXED: check the whole column and both upper diagonals safely
const check = (board, i, j) => {
  const n = board.length;

  // same column (upwards)
  for (let r = 0; r < i; r++) if (board[r][j] === 1) return false;

  // upper-left diagonal
  for (let r = i - 1, c = j - 1; r >= 0 && c >= 0; r--, c--)
    if (board[r][c] === 1) return false;

  // upper-right diagonal
  for (let r = i - 1, c = j + 1; r >= 0 && c < n; r--, c++)
    if (board[r][c] === 1) return false;

  return true;
};

// FIXED: proper backtracking; keep your params/signature
const n_queen = (n, board = boardP(n), i = 0, col = 0) => {
  // base: placed queens in all rows -> return the board
  if (i === n) return board;

  // try columns from 'col' onward in this row
  for (let j = col; j < n; j++) {
    if (check(board, i, j)) {
      board[i][j] = 1; // place
      const res = n_queen(n, board, i + 1, 0); // go to next row
      if (res) return res; // propagate success
      board[i][j] = 0; // backtrack
    }
  }

  // no column worked in this row -> dead end
  return null;
};

console.log(n_queen(4));
// e.g. one valid solution:
// [
//   [0,1,0,0],
//   [0,0,0,1],
//   [1,0,0,0],
//   [0,0,1,0]
// ]

//rat-maze problem

// 0 = blocked, 1 = open
const stepCheck = (maze, row, col) => {
  // CHANGED: added bounds checks + strict equality to avoid crashes on out-of-range indices
  return (
    row >= 0 &&
    col >= 0 &&
    row < maze.length &&
    col < maze[0].length &&
    maze[row][col] === 1
  );
};

const noOfPaths = (
  maze,
  ini = { row: 0, col: 0 },
  count = 0, // CHANGED: kept for signature compatibility, but we now RETURN counts instead of mutating this
  prev = { row: 0, col: 0 }, // CHANGED: kept for signature; no longer needed due to proper backtracking
  // CHANGED: added visited matrix to prevent cycles when allowing 4-direction moves
  visited = Array.from({ length: maze.length }, () =>
    Array(maze[0].length).fill(false)
  )
) => {
  // CHANGED: your code referenced row/col without defining them; we now take them from 'ini'
  const { row, col } = ini;

  // CHANGED: early exit if current cell is invalid/blocked/out of bounds
  if (!stepCheck(maze, row, col)) return 0;

  // base case: reached destination → count this path as 1
  if (row === maze.length - 1 && col === maze[0].length - 1) {
    // CHANGED: return 1 so totals bubble up correctly
    return 1;
  }

  // CHANGED: avoid revisiting the same cell in the current path
  if (visited[row][col]) return 0;
  visited[row][col] = true;

  let total = 0;

  // Explore 4 directions (Down, Right, Up, Left).
  // CHANGED: also check visited next cells to avoid cycles.
  if (stepCheck(maze, row + 1, col) && !visited[row + 1][col]) {
    total += noOfPaths(maze, { row: row + 1, col }, count, prev, visited);
  }
  if (stepCheck(maze, row, col + 1) && !visited[row][col + 1]) {
    total += noOfPaths(maze, { row, col: col + 1 }, count, prev, visited);
  }
  if (stepCheck(maze, row - 1, col) && !visited[row - 1][col]) {
    total += noOfPaths(maze, { row: row - 1, col }, count, prev, visited);
  }
  if (stepCheck(maze, row, col - 1) && !visited[row][col - 1]) {
    total += noOfPaths(maze, { row, col: col - 1 }, count, prev, visited);
  }

  // CHANGED: proper backtracking—unmark before returning so other paths can use this cell
  visited[row][col] = false;

  // CHANGED: removed your 'else noOfPaths(...prev...)'—with visited + backtracking,
  // recursion naturally explores alternatives; "jumping back" manually is unnecessary and causes double work.
  return total;
};

console.log(
  noOfPaths([
    [1, 0, 0, 0, 0, 0],
    [1, 0, 1, 1, 1, 0],
    [1, 1, 1, 0, 1, 1],
    [0, 0, 0, 0, 0, 1],
    [0, 0, 0, 0, 0, 1],
    [0, 0, 0, 0, 0, 1],
  ])
);
