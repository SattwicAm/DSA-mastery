//LIFO principle

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Stack {
  constructor(value) {
    this.head = new Node(value);
    this.length = 1;
  }
  push(value) {
    let newNode = new Node(value);
    if (this.length === 0) {
      this.head = newNode;
      this.length = 1;
      return true;
    }
    newNode.next = this.head;
    this.head = newNode;
    this.length++;
    return true;
  }
  pop() {
    if (this.length === 0) {
      return false;
    }
    if (this.length === 1) {
      let val = this.head;
      this.head = null;
      return val;
    }
    let val = this.head;
    let top = this.head;
    this.head = this.head.next;
    top = null;
    this.length--;
    return val;
  }
}
