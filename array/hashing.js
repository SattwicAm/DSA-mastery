//two sum
//sum of any two nos of a given arr=k
//[-3, 4, 1, 90], 1  o/p:[0,1]
const twoNoSum = (arr, k) => {
  let hash = {};
  for (let i = 0; i < arr.length; i++) {
    if (k - arr[i] in hash) return [hash[k - arr[i]], i];
    hash[arr[i]] = i;
  }
  return [];
};

console.log(twoNoSum([-3, 4, 1, 90], 1));

//frequency>n/2 times in a given array
/*
Input: [2, 2, 1, 1, 2, 2]
Output: 2
*/

const freqCount = (arr) => {
  let count = arr.length / 2;
  let hash = {};
  for (let j = 0; j < arr.length; j++) {
    if (arr[j] in hash) {
      hash[arr[j]]++;
      if (count < hash[arr[j]]) return arr[j];
    } else {
      hash[arr[j]] = 1;
      if (count < hash[arr[j]]) return arr[j];
    }
  }
  return 0;
};

console.log(freqCount([2, 2, 1, 1, 2, 2]));

//moore's algo
const majority = (arr) => {
  let count = 0;
  let elem = 0;
  for (let i = 0; i < arr.length; i++) {
    if (count == 0) {
      elem = arr[i];
      count++;
    } else {
      if (arr[i] == elem) {
        count++;
      } else {
        count--;
      }
    }
  }
  return elem;
};
console.log(majority([2, 2, 1, 1, 2, 2]));

//longest consecutive integer present in a array
/*

Input: [100, 4, 200, 1, 3, 2]
Output: 4
Explanation: The longest consecutive sequence is [1, 2, 3, 4]

*/
const longestConsecutiveSequence = (arr) => {
  let max = 0;
  let obj = {};
  for (let i = 0; i < arr.length; i++) {
    obj[arr[i]] = true;
  }

  for (let i = 0; i < arr.length; i++) {
    if (!(arr[i] - 1 in obj)) {
      curr = arr[i];
      ini = 1;
    } else {
      continue;
    }

    while (curr + 1 in obj) {
      ini++;
      curr++;
    }
    max = Math.max(ini, max);
  }
  return max;
};

console.log(longestConsecutiveSequence([100, 4, 200, 1, 3, 2]));

/*
const consecutiveCount = (arr) => {
  let count = 0;
  let hash = {};
  for (let i = 0; i < arr.length; i++) {
    if (!(arr[i] in hash)) {
      hash[arr[i]] = 1;
    }
  }
  count = 1;
  let i = 0;
  while (i < arr.length) {
    if (arr[i] - 1 in hash) {
      if (hash[arr[i] - 1] > hash[arr[i]]) hash[arr[i] - 1]++;
      else hash[arr[i]]++;
      let value = Math.max(hash[arr[i]], hash[arr[i] - 1]);
      hash[arr[i]] = value;
      hash[arr[i] - 1] = value;
      if (count < hash[arr[i]]) count = hash[arr[i]];
    }
    i++;
  }
  return count;
};

wrong why??
find out yourself
console.log(consecutiveCount([10, 5, 12, 3, 55, 11, 13])) // ❌ Likely 2 or 3

*/

//return the first non repeating character in the string
/*
Input: "leetcode"
Output: "l"

Input: "aabbcc"
Output: -1

*/

const firstUniqueChar = (s) => {
  const count = {};

  // Count frequencies
  for (let char of s) {
    count[char] = (count[char] || 0) + 1;
  }

  // Find the first char with count 1 in original string order
  for (let char of s) {
    if (count[char] === 1) return char;
  }

  return -1;
};

//group anagram
/*
Input: ["eat", "tea", "tan", "ate", "nat", "bat"]

After sorting:
{
  "aet": ["eat", "tea", "ate"],
  "ant": ["tan", "nat"],
  "abt": ["bat"]
}

Output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]

*/

const groupAnagrams = (strs) => {
  const map = {}; // Step 1: Create an empty object to group anagrams

  for (let word of strs) {
    // Step 2: Sort the word alphabetically to use as a key
    const key = word.split("").sort().join("");

    // Step 3: If key doesn't exist, initialize it with an empty array
    if (!map[key]) {
      map[key] = [];
    }

    // Step 4: Push the original word into the group
    map[key].push(word);
  }

  // Step 5: Return all grouped anagram arrays
  return Object.values(map);
};

//Longest Substring Without Repeating Characters
/*
Input: "abcabcbb"
Output: 3 // "abc"

Input: "bbbbb"
Output: 1 // "b"

Input: "pwwkew"
Output: 3 // "wke"
*/
const longestNonrepeating = (word) => {
  let arr = word.split("");
  let map = {};
  let count = 0;
  let max = 0;
  for (let i = 0; i < arr.length; i++) {
    if (!(arr[i + 1] in map)) {
      count++;
      map[arr[i]] = true;
    } else {
      max = Math.max(count, max);
      count--;
      delete map[arr[i + 1]];
    }
  }
  return max;
};

console.log(longestNonrepeating("dvdf"));
