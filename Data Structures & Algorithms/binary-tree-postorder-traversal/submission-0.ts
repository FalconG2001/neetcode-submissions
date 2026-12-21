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
     * @return {number[]}
     */
    postorderTraversal(root: TreeNode | null): number[] {
        const res = new Array<number>();

        const dfs = (root: TreeNode) => {
            if(!root) return;

            dfs(root.left);
            dfs(root.right);

            res.push(root.val);
        }

        dfs(root);

        return res;
    }
}
