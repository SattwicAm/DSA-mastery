//find minimum no of platforms required so that no train waits
/*
Arrival:    [ 900,  940,  950, 1100, 1500, 1800 ]
Departure:  [ 910, 1200, 1120, 1130, 1900, 2000 ]
o/p:3
*/

/*
const platformCount = (arrival, departure) => {
  let i = 0;
  let p = 1;

  while (i < arrival.length) {
    i++;
    if (arrival[i] < departure[i - 1]) {
      p++;
    }
  }
  return p;
};

console.log(
  platformCount(
    [900, 940, 950, 1100, 1500, 1800],
    [910, 1200, 1120, 1130, 1900, 2000]
  )
);

this is wrong approach not completely but incomplete

*/

const findMinimumPlatforms = (arrival, departure) => {
  const n = arrival.length;

  // Step 1: Sort both arrival and departure times
  arrival.sort((a, b) => a - b);
  departure.sort((a, b) => a - b);

  // Step 2: Initialize pointers and platform counters
  let i = 0; // Pointer for arrival[]
  let j = 0; // Pointer for departure[]
  let platforms = 0; // Current platforms needed
  let maxPlatforms = 0; // Max platforms ever needed (answer)

  // Step 3: Traverse through both arrays
  while (i < n && j < n) {
    // If next train arrives before or at same time as the current departure
    if (arrival[i] <= departure[j]) {
      platforms++; // Need a new platform
      i++; // Move to next arrival
      maxPlatforms = Math.max(maxPlatforms, platforms); // Update max if needed
    } else {
      platforms--; // A train has departed → free a platform
      j++; // Move to next departure
    }
  }

  // Step 4: Return the maximum platforms ever needed
  return maxPlatforms;
};

//merge intervals
/*
step1: sort arr[i][0] and push it in newArr[i][0] then arr[i][1] and newArr[i][1] then 

*/

const mergeInterval = (arr) => {
  let newArr1 = [];
  let newArr2 = [];
  for (let i = 0; i < arr.length; i++) {
    newArr1[i] = arr[i][0];
    newArr2[i] = arr[i][1];
  }
  newArr1.sort((a, b) => a - b);
  newArr2.sort((a, b) => a - b);
  for (let i = 0; i < arr.length; i++) {
    arr[i][0] = newArr1[i];
    arr[i][1] = newArr2[i];
  }
  let result = [[]];
  let skip = -1;
  for (let i = 0; i < arr.length; i++) {
    if (i == 0) {
      skip = 0;
      result[i][0] = arr[i][0];
      result[i][1] = arr[i][1];
      continue;
    }
    if (arr[i][0] + 1 == arr[i + 1][0] && arr[skip - 1][0] != arr[i][0] - 1) {
      skip = i + 1;
      result[i][0] = arr[i][0];
    } else if (
      arr[i][0] + 1 == arr[i + 1][0] &&
      arr[skip - 1][0] == arr[i][0] - 1
    ) {
      skip = i + 1;
    } else if (arr[i][0] + 1 != arr[i + 1][0] && skip == i) {
      result[i][1] = arr[i][1];
    } else {
      result[i][0] = arr[i][0];
      result[i][1] = arr[i][1];
    }
  }
  return result;
};

console.log(
  mergeInterval([
    [5, 7],
    [1, 3],
    [2, 4],
    [6, 8],
  ])
);
