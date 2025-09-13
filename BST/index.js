//building a binary search tree
//[1,2,4,-1,-1,3,-1,6,-1,-1]

class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const newNode = new Node(value);
    if (this.root === null) {
      this.root = newNode;
    } else {
      this._insertNode(this.root, newNode); // Note: use this._insertNode
    }
  }

  _insertNode(root, newNode) {
    if (newNode.value < root.value) {
      if (root.left === null) {
        root.left = newNode;
      } else {
        this._insertNode(root.left, newNode);
      }
    } else {
      if (root.right === null) {
        root.right = newNode;
      } else {
        this._insertNode(root.right, newNode);
      }
    }
  }
  preOrderTraversal(root = this.root, arr = []) {
    if (root === null) return arr;
    arr.push(root.value);
    this.preOrderTraversal(root.left, arr);
    this.preOrderTraversal(root.right, arr);

    return arr;
  }
  inOrderTraversal(root = this.root, arr = []) {
    if (root === null) return arr;
    this.inOrderTraversal(root.left, arr);
    arr.push(root.value);
    this.inOrderTraversal(root.right, arr);

    return arr;
  }

  postOrderTraversal(root = this.root, arr = []) {
    if (root === null) return arr;
    this.postOrderTraversal(root.left, arr);
    this.postOrderTraversal(root.right, arr);
    arr.push(root.value);

    return arr;
  }
}
