//---->greedy method is usually used in the optimal solution problems
//You're given n meetings with start and end times. Find the maximum number of non-overlapping meetings that can be scheduled in a single room.

//Start = [1, 3, 0, 5, 8, 5]
//End   = [2, 4, 6, 7, 9, 9]
//Max meetings = 4

const maxCount = (start, end) => {
  const pair = [];
  for (let i = 0; i < start.length; i++) pair.push([start[i], end[i]]);
  pair.sort((a, b) => a[1] - b[1]); // sort by end time

  let count = 1; // take the first
  let i = 0; // index of last selected meeting
  let j = 1; // scan next

  while (j < pair.length) {
    if (pair[j][0] >= pair[i][1]) {
      // <= allows back-to-back
      count++;
      i = j; // update last selected
    }
    j++; // always advance j
  }

  return count;
};

console.log(maxCount([1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]));

//job sequence-->[{id:a,dl:2,prof:100},{id:b,dl:1,prof:19},{id:c,dl:2,prof:27},{id:d,dl:1,prof:25},{id:e,dl:3,prof:15}]

const jobSequence = (arr) => {
  arr.sort((a, b) => b.prof - a.prof);
  let maxDl = 0;
  let endSlot = {};
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].dl > maxDl) {
      maxDl = arr[i].dl;
      endSlot = arr[i];
    } else if (arr[i].dl == maxDl) {
      if (endSlot.prof < arr[i].prof) endSlot = arr[i];
    }
  }
  let slots = [];
  for (let i = 0; i < maxDl; i++) {
    if (i == maxDl - 1) {
      slots[i] = endSlot;
    } else {
      slots[i] = null;
    }
  }
  let totProf = endSlot.prof;
  let j = 0;
  for (let i = slots.length - 2; i >= 0; i--) {
    if (arr[j] == endSlot) {
      j++;
      continue;
    }
    let p = arr[j].dl - 1;
    while (slots[p] != null && p >= 0) {
      p--;
    }
    if (p >= 0) {
      slots[p] = arr[j];
      totProf = totProf + arr[j].prof;
    }
    j++;
  }
  return { totalProfit: totProf, jobs: slots };
};

console.log(
  jobSequence([
    { id: "a", dl: 2, prof: 100 },
    { id: "b", dl: 1, prof: 19 },
    { id: "c", dl: 2, prof: 27 },
    { id: "d", dl: 1, prof: 25 },
    { id: "e", dl: 3, prof: 15 },
  ])
);
