//stair case problem

/*
you got to reach to stair no 3 starting from 0 and you are allowed to take 1 and 2 steps at a time
*/

const twoSteps = (n, memo = []) => {
  if (n < 0) return 0; // no ways for negative steps
  if (n === 0) return 1; // 1 way to stay at ground
  if (n === 1) return 1;
  if (n === 2) return 2;
  if (memo[n] !== undefined) return memo[n];

  memo[n] = twoSteps(n - 1, memo) + twoSteps(n - 2, memo);
  return memo[n];
};

console.log(twoSteps(5));

//min cost to reach the top of the staircase
/*
you are given an array of cost of respective stairs cost you need to find the min price
*/

const minCostStairs = (n, costarr, arr = []) => {
  if (n === 1) return costarr[1];
  if (n === 2) return costarr[2];
  if (arr[n] !== undefined) return arr[n];
  arr[n] =
    Math.min(
      minCostStairs(n - 1, costarr, arr),
      minCostStairs(n - 2, costarr, arr)
    ) + costarr[n];
  return arr[n];
};
console.log(minCostStairs(3, [0, 3, 2, 4]));
