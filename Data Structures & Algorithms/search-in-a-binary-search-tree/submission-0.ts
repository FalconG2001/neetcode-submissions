/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number;
 *     left: TreeNode | null;
 *     right: TreeNode | null;
 *     constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} val
     * @return {TreeNode}
     */
    searchBST(root: TreeNode | null, val: number): TreeNode | null {
        let head = root;

        while(head){
            if(head.val === val) break;
            else if(val > head.val) head = head.right;
            else if(val < head.val) head = head.left;
        }

        return head;
    }
}
