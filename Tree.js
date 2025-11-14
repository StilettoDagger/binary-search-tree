import Node from "./Node.js";
import Queue from "./Queue.js";

export default class Tree {
	constructor(arr) {
		this.buildTree(arr);
	}

	buildTree(arr) {
		arr.sort((a, b) => a - b);
		const n = arr.length;
		this.root = this.createBST(arr, 0, n - 1);
	}

	createBST(arr, start, end) {
		if (start > end) return null;

		const mid = Math.floor((start + end) / 2);
		const root = new Node(arr[mid]);

		root.left = this.createBST(arr, start, mid - 1);
		root.right = this.createBST(arr, mid + 1, end);

		return root;
	}

	prettyPrint(node = this.root, prefix = "", isLeft = true) {
		if (node === null) {
			return;
		}
		if (node.right !== null) {
			this.prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
		}
		console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
		if (node.left !== null) {
			this.prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
		}
	}

    insert(value, node = this.root) {
        if (node === null) {
            return new Node(value);
        }
        if (value < node.data) {
            node.left = this.insert(value, node.left);
        }
        else {
            node.right = this.insert(value, node.right);
        }
        return node;
    }

    getSuccessor(node) {
        node = node.right;
        while (node !== null && node.left !== null) {
            node = node.left;
        }
        return node;
    }

    remove(value, node = this.root) {
        if (node === null) {
            return node;
        }
        if (value === node.data) {
            if (node.left === null && node.right === null) {
                return null;
            }
            else if (node.left && node.right === null) {
                return node.left;
            }
            else if (node.left === null && node.right) {
                return node.right;
            }
            else if (node.left && node.right) {
                const next = this.getSuccessor(node);
                [node.data, next.data] = [next.data, node.data];
                node.right = this.remove(value, node.right);
            }
        }
        else if (value < node.data) {
            node.left = this.remove(value, node.left);
        }
        else {
            node.right = this.remove(value, node.right);
        }
        return node;
    }

    find(value) {
        let curr = this.root;

        while (curr !== null) {
            if (curr.data === value) {
                return curr;
            }

            if (value < curr.data) {
                curr = curr.left;
            }

            if (value > curr.data) {
                curr = curr.right;
            }
        }

        return curr;
    }
    
    levelOrderForEach(callback) {
        if (typeof callback !== "function") {
            throw new Error("A callback is required to use this function.");
        }
        const nodeQueue = new Queue();
        nodeQueue.enqueue(this.root);

        while (!nodeQueue.isEmpty()) {
            const curr = nodeQueue.dequeue();

            if (curr.left) nodeQueue.enqueue(curr.left);
            if (curr.right) nodeQueue.enqueue(curr.right);

            callback(curr);
        }
    }

    inOrderForEach(callback, node = this.root) {
        if (typeof callback !== "function") {
            throw new Error("A callback is required to use this function.");
        }
        if (node === null) {
            return
        }
        this.inOrderForEach(callback, node.left);
        callback(node);
        this.inOrderForEach(callback, node.right);
    }

    preOrderForEach(callback, node = this.root) {
        if (typeof callback !== "function") {
            throw new Error("A callback is required to use this function.");
        }
        if (node === null) {
            return;
        }
        callback(node);
        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);
    }

    postOrderForEach(callback, node = this.root) {
        if (typeof callback !== "function") {
            throw new Error("A callback is required to use this function.");
        }
        if (node === null) {
            return;
        }
        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);
        callback(node);
    }
    height(value = null, node = null) {

        if (value === null && node === null) {
            node = this.root;
        }
        else if (value !== null && node === null) {
            node = this.find(value);
            if (node === null) {
                return node;
            }
        }

        const calcHeight = (node) => {
            if (node === null) {
                return 0;
            }
            let leftHeight = 0;
            let rightHeight = 0;
            if (node.left) {
                leftHeight = 1 + calcHeight(node.left);
            }
            if (node.right) {
                rightHeight = 1 + calcHeight(node.right);
            }
            return Math.max(leftHeight, rightHeight);
        }

        return calcHeight(node);
    }

    depth(value) {
        let currentDepth = 0;

        let curr = this.root;

        if (curr === null) {
            return null;
        }

        while (curr !== null) {
            if (value === curr.data) {
                return currentDepth;
            }
            if (value < curr.data) {
                curr = curr.left;
            }
            else {
                curr = curr.right;
            }
            currentDepth++;
        }
        return null;
    }

    isBalanced(node = this.root) {
        if (node === null || (node.left === null && node.right === null)) {
            return true;
        }

        const leftHeight = node.left ? this.height(null, node.left) : -1;
        const rightHeight = node.right ? this.height(null, node.right) : -1;

        if (Math.abs(leftHeight - rightHeight) > 1) {
            return false;
        }

        return this.isBalanced(node.left) && this.isBalanced(node.right);
    }
    
    rebalance() {
        const newArr = [];

        this.inOrderForEach((node) => {
            newArr.push(node.data);
        });

        this.buildTree(newArr);
    }
}

const testArr = [1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324];

const treeTest = new Tree(testArr);

// treeTest.insert(2);
treeTest.prettyPrint();

// treeTest.remove(4);


treeTest.prettyPrint(treeTest.find(23));
console.log(treeTest.find(20));

// treeTest.levelOrderForEach((node) => {
//     console.log(node.data);
// })
treeTest.postOrderForEach((node) => {
    console.log(node.data);
})

console.log(treeTest.height());
// treeTest.levelOrderForEach();
console.log(treeTest.depth(67));
treeTest.insert(2);
treeTest.prettyPrint();
console.log(treeTest.depth(2));
console.log(treeTest.isBalanced());
treeTest.rebalance();
treeTest.prettyPrint();
