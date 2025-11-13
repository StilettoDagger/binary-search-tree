import Node from "./Node.js";

export default class Tree {
	constructor(arr) {
		this.buildTree(arr);
	}

	buildTree(arr) {
		arr.sort();
		console.log(arr);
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
}

const treeTest = new Tree([4, 5, 6, 3, 1]);

treeTest.prettyPrint();
