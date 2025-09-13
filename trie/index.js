class Node {
  constructor() {
    this.children = {};
    this.end = false;
  }
}

class Trie {
  constructor() {
    this.root = new Node();
  }
  insert(word) {
    let curr = this.root;
    for (let char of word) {
      if (!curr.children[char]) curr.children[char] = new Node();
      curr = curr.children[char];
    }
    curr.end = true;
  }
  search(word) {
    let curr = this.root;
    for (let char of word) {
      if (!curr.children[char]) return false;
      curr = curr.children[char];
    }
    return true;
  }
  autoComplete(prefix) {
    let curr = this.root;
    for (let char of prefix) {
      if (!curr.children[char]) return [];
      curr = curr.children[char];
    }
    return Object.keys(curr.children); // ✅ just get next letters
  }
}
