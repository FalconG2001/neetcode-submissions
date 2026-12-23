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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {
        if(!root) return root;
        
        const queue = new Array<TreeNode>(root);
        let head = 0;

        while (head < queue.length) {
            const node = queue[head++];

            if(node.left) queue.push(node.left);
            if(node.right) queue.push(node.right);

            const temp = node.left;
            node.left = node.right;
            node.right = temp;
        }

        return root;
    }
}
