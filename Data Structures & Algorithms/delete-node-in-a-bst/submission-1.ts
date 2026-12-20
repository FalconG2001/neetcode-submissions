/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} key
     * @return {TreeNode}
     */
    deleteNode(root: TreeNode | null, key: number): TreeNode {
        if (!root) return null;

        if (key < root.val) {
            root.left = this.deleteNode(root.left, key);
        } 
        else if (key > root.val) {
            root.right = this.deleteNode(root.right, key);
        } 
        else {
            // Case 1: No left child
            if (!root.left) return root.right;

            // Case 2: No right child
            if (!root.right) return root.left;

            // Case 3: Both children exist
            // Find inorder successor (smallest in right subtree)
            let curr = root.right;

            while (curr.left) {
                curr = curr.left;
            }

            // Replace current node's value
            root.val = curr.val;

            // Delete the original successor node
            root.right = this.deleteNode(root.right, curr.val);
        }

        return root;
    }
}
