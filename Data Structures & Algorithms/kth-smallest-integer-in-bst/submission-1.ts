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
        const stack: TreeNode[] = [];
        let curr = root;

        while(curr || stack.length > 0) {

            // Go as far left as possible
            while(curr) {
                stack.push(curr);
                curr = curr.left;
            }

            // Process current node
            curr = stack.pop()!;

            k--;

            if(k === 0) return curr.val;

            // Visit right subtree
            curr = curr.right;
        }

        return -1;
    }
}
