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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root: TreeNode | null, k: number): number {
        return this.inorderTraversal(root)[k - 1];
    }

    inorderTraversal(root: TreeNode | null): number[]{
        if(!root) return [];
        if(root.left === null && root.right === null) return [root.val];

        return [...this.inorderTraversal(root.left), root.val, ...this.inorderTraversal(root.right)];
    }
}
