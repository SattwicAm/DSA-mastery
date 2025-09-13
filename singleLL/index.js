class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor(newNode) {
    this.head = new Node(newNode);
    this.tail = this.head;
    this.length = 1;
  }
  push(value) {
    //adding node to the end of the LL
    const newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      this.tail = this.head;
      this.length = 1;
    } else {
      this.tail.next = newNode;
      this.tail = this.tail.next;
      this.length++;
    }
    return;
  }
  pop() {
    //deleting a node from the end
    if (!this.head) return null;
    let p = this.head;
    if (this.length === 1) {
      this.head = null;
      return p;
    }
    for (let i = 0; i < this.length - 1; i++) {
      p = p.next;
    }
    let val = this.tail;
    p.next = null;

    this.tail = p;
    this.length--;
    return val;
  }
  shift() {
    if (this.length === 0) return null;
    let p = this.head;
    this.head = this.head.next;
    this.length--;
    p.next = null;
    return p;
  }
  unshift(value) {
    let newNode = new Node(value);
    if (this.length === 0) {
      this.head = newNode;
      this.tail = this.head;
      this.length = 1;
      return;
    }
    newNode.next = this.head;
    this.head = newNode;
    this.length++;
    return;
  }
  insert(position, value) {
    if (this.length === 0 || position > this.length) return false;
    let newNode = new Node(value);
    let index = position - 1;
    if (index === 0) {
      this.head = newNode;
      this.length++;
      return true;
    }

    let prev = this.head;
    let succ = this.head.next;
    let i = 0;
    while (i !== index - 1) {
      prev = succ;
      succ = succ.next;
      i++;
    }
    prev.next = newNode;
    newNode.next = succ;
    this.length++;
    return true;
  }
  printList() {
    let arr = [];
    let p = this.head;
    if (this.length === 1) return [p.value];
    while (p !== null) {
      arr.push(p.value);
      p = p.next;
    }
    return arr;
  }
  search(value) {
    if (this.length === 0) return false;
    let p = this.head;
    while (p === null) {
      if (p.value === value) return true;
      p = p.next;
    }
    return false;
  }
}
