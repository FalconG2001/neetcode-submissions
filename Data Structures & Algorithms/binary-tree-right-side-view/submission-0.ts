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
    rightSideView(root: TreeNode | null): number[] {
        if(!root) return [];

        let head = 0;
        const queue = new Array<TreeNode>(root);
        const res = new Array<number>();

        while(queue.length > head){
            const len = queue.length - head;
            for(let i = 0; i < len; i++){
                const q = queue[head++];
                if(i === len - 1){
                    res.push(q.val);
                }
                if(q.left) queue.push(q.left);
                if(q.right) queue.push(q.right);
            }
        }

        return res;
    }
}
