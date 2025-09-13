class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}
class DoubleLL {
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
      newNode.prev = this.tail;
      this.tail = newNode;
      this.length++;
    }
    return;
  }
  pop() {
    if (this.length === 0) return null;
    if (this.length === 1) {
      let val = this.head;
      this.head = null;
      this.tail = null;
      this.length--;
      return val;
    }
    let p = this.tail;
    this.tail = p.prev;
    this.tail.next = null;
    p.prev = null;
    this.length--;
    return p;
  }
  unshift(value) {
    let newNode = new Node(value);
    if (this.length === 0) {
      this.head = newNode;
      this.tail = this.head;
      this.length++;
      return true;
    }
    this.head.prev = newNode;
    newNode.next = this.head;
    this.head = newNode;
    this.length++;
    return true;
  }
  shift() {
    if (this.length === 0) return null;
    if (this.length === 1) {
      let p = this.head;
      this.head = null;
      this.tail = null;
      this.length--;
      return p;
    }
    let p = this.head;
    this.head = this.head.next;
    this.head.prev = null;
    p.next = null;
    this.length--;
    return p;
  }
  reverse() {
    if (this.length === 1 || this.length === 0) {
      return false;
    }
    if (this.length === 2) {
      this.head.next = null;
      this.tail.next = this.head;
      this.head = this.tail;
      this.tail = this.head.next;
      return true;
    }
    let a = this.head;
    let b = this.head.next;
    let c = b.next;
    while (c !== null) {
      b.next = a;
      a = b;
      b = c;
      c = c.next;
    }
    this.head.next = null;
    this.tail = this.head;
    this.head = a;
    return true;
  }
}
