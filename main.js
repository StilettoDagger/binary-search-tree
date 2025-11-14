import Tree from "./Tree.js";

function generateRandomArray(size) {
    const arr = new Array(size);

    for (let i = 0; i < size; i++) {
        arr[i] = Math.floor(Math.random() * size);
    }

    return Array.from(new Set([...arr]));
}

const arr = generateRandomArray(50);
console.log(arr);


const tree = new Tree(arr);
tree.prettyPrint();

console.log(tree.isBalanced() ? "Tree is balanced." : "Tree is unbalanced.");
console.log("Tree elements in level-order: ");
tree.levelOrderForEach((node) => {
    console.log(node.data);
})
console.log("Tree elements in pre-order: ");
tree.preOrderForEach((node) => {
    console.log(node.data);
})
console.log("Tree elements in post-order: ");
tree.postOrderForEach((node) => {
    console.log(node.data);
})
console.log("Tree elements in in-order: ");
tree.inOrderForEach((node) => {
    console.log(node.data);
})

tree.insert(101);
tree.insert(150);
tree.remove(10);

tree.prettyPrint();

console.log(tree.isBalanced() ? "Tree is balanced." : "Tree is not balanced.");

tree.rebalance();

tree.prettyPrint();

console.log(tree.isBalanced() ? "Tree is balanced." : "Tree is not balanced.");

console.log("Tree elements in level-order: ");
tree.levelOrderForEach((node) => {
    console.log(node.data);
})
console.log("Tree elements in pre-order: ");
tree.preOrderForEach((node) => {
    console.log(node.data);
})
console.log("Tree elements in post-order: ");
tree.postOrderForEach((node) => {
    console.log(node.data);
})
console.log("Tree elements in in-order: ");
tree.inOrderForEach((node) => {
    console.log(node.data);
})