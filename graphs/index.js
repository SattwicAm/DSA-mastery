//checking for a cycle
/*
    {
        1-[0,2],
        0-[1,2,3],
        2-[1,0],
        3-[0,4],
        4-[3]
    }

    check for cycle in this
*/

const cycleCheckDFS = (src, graph, prev = 0, visited = {}) => {
  visited[src] = true;
  for (let node of graph[src]) {
    if (!visited[node]) {
      //the below step is really really important
      if (cycleCheckDFS(node, graph, src, visited)) return true;
    } else if (visited[node] && node != prev) {
      return true;
    }
  }
  return false;
};

let graph = {
  0: [1],
  1: [0, 2],
  2: [1, 3, 4],
  3: [2, 4], // 2-3-4-2 forms a cycle
  4: [2, 3],
};

console.log(cycleCheckDFS(1, graph));
