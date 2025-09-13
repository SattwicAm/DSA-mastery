//based on fifo

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class queue {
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
    //deleting from the first of the queue
    if (this.length === 0) return null;
    if (this.length === 1) {
      let val = this.head;
      this.head = null;
      this.length--;
      return val;
    }
    let temp = this.head;
    this.head = this.head.next;
    temp.next = null;
    this.length--;
    return temp;
  }
}
