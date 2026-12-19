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
     * @param {number} val
     * @return {TreeNode}
     */
    insertIntoBST(root: TreeNode | null, val: number): TreeNode {
        if(root === null) return new TreeNode(val);
        let head = root;

        while(head){
            if(val < head.val){
                if(head.left === null){
                    const newNode = new TreeNode(val);
                    head.left = newNode;
                    break;
                }
                head = head.left;
            }else if(val > head.val){
                if(head.right === null){
                    const newNode = new TreeNode(val);
                    head.right = newNode;
                    break;
                }
                head = head.right;
            }
        }

        return root;
    }
}
