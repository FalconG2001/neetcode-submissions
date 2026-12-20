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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder: number[], inorder: number[]): TreeNode {
        const inorderMap = new Map<number, number>();

        for(let i = 0; i < inorder.length; i++){
            inorderMap.set(inorder[i], i);
        }

        let preIndex = 0;

        const build = (left: number, right: number): TreeNode | null => {
            if(left > right) return null;

            const rootVal = preorder[preIndex++];
            const root = new TreeNode(rootVal);

            const rootIdx = inorderMap.get(rootVal)!;

            root.left = build(left, rootIdx - 1);
            root.right = build(rootIdx + 1, right);

            return root;
        };

        return build(0, inorder.length - 1);
    }
}
