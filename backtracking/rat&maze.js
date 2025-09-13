const visitedP = (n) => {
  let arr = []; // ok
  for (let i = 0; i < n; i++) {
    arr[i] = [];
    for (let j = 0; j < n; j++) {
      arr[i][j] = []; // using [] as "unvisited" sentinel
    }
  }
  return arr;
};

// Put `n` before the default that needs it (Fix #1)
// Also: mark/unmark current cell to avoid ping-pong (Fix #6)
// Accumulate and return count from recursive calls (Fix #4)
// Remove the mis-attached else backtrack (Fix #5)
const pathCount = (
  maze,
  n,
  visited = visitedP(n),
  r,
  c,
  prevr = 0,
  prevc = 0,
  count = 0
) => {
  // mark current cell as visited once (stores predecessor as you intended)
  if (visited[r][c].length === 0) visited[r][c] = [prevr, prevc];

  // base case: reached goal
  if (r === n - 1 && c === n - 1) {
    // unmark current so other paths can reuse it when unwinding
    visited[r][c] = [];
    return count + 1; // propagate increment (Fix #4)
  }

  // try all 4 directions, accumulate returned count
  if (check(maze, visited, r + 1, c, n)) {
    // down
    visited[r + 1][c] = [r, c];
    count = pathCount(maze, n, visited, r + 1, c, r, c, count);
    visited[r + 1][c] = []; // backtrack unmark
  }
  if (check(maze, visited, r, c + 1, n)) {
    // right
    visited[r][c + 1] = [r, c];
    count = pathCount(maze, n, visited, r, c + 1, r, c, count);
    visited[r][c + 1] = [];
  }
  if (check(maze, visited, r - 1, c, n)) {
    // up
    visited[r - 1][c] = [r, c];
    count = pathCount(maze, n, visited, r - 1, c, r, c, count);
    visited[r - 1][c] = [];
  }
  if (check(maze, visited, r, c - 1, n)) {
    // left
    visited[r][c - 1] = [r, c];
    count = pathCount(maze, n, visited, r, c - 1, r, c, count);
    visited[r][c - 1] = [];
  }

  // unmark current and return accumulated count
  visited[r][c] = [];
  return count;
};

// Add bounds guard and fix visited check (Fix #2 & #3)
const check = (maze, visited, r, c, n) => {
  if (r < 0 || c < 0 || r >= n || c >= n) return false; // bounds
  return maze[r][c] === 1 && visited[r][c].length === 0; // open & unvisited
};
