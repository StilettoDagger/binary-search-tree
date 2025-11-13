import LinkedList from "./LinkedList.js";

export default class Queue {
    constructor() {
        this.queue = new LinkedList();
    }

    enqueue(value) {
        this.queue.prepend(value);
    }

    dequeue() {
        return this.queue.pop().value;
    }

    isEmpty() {
        return this.queue.size === 0;
    }
}