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
     * @return {number[][]}
     */
    levelOrder(root: TreeNode | null): number[][] {
        if(!root) return [];
        if(root.left === null && root.right === null) return [[root.val]];

        const queue = new Array<TreeNode | null>();
        queue.push(root);
        const res = new Array<number[]>();

        while(queue.length > 0){
            let len = queue.length;
            const newArr = new Array<number>();
            while(len > 0){
                const q = queue.shift();
                len--;
                if(q.left) queue.push(q.left);
                if(q.right) queue.push(q.right);
                newArr.push(q.val);
            }

            res.push(newArr);
        }

        return res;
    }
}
