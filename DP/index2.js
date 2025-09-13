//n=3 k=2 p=[3,2,4] price of landing each step
function way(n, memo = {}, price) {
  if (n === 0) return 0;
  if (memo[n]) return memo[n];
  /*if (way(n - 1, memo, price) > way(n - 2, memo, price))
    memo[n] = way(n - 2, memo, price) + price[n - 1];
  if (way(n - 1, memo, price) < way(n - 2, memo, price))
    memo[n] = way(n - 1, memo, price) + price[n - 1];
  
  this is not a very efficient way why??
  because we had to calculate way(n - 1, price, memo); && 
  way(n - 2, price, memo); twice and also we haven't taken care of the equal price walla case 
  
  */
  const oneStep = way(n - 1, price, memo);
  const twoStep = way(n - 2, price, memo);

  memo[n] = price[n] + Math.min(oneStep, twoStep);
  return memo[n];
}
