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
        if(!root) return root;
        let head = root, prev = root;

        while(head){
            if(key < head.val){
                prev = head;
                head = head.left;
            }else if(key > head.val){
                prev = head;
                head = head.right;
            }else{
                break;
            }
        }

        if(!head) return root;
        if(head === root && head.left === null && head.right === null){
            return null;
        }
        if(head.left === null && head.right === null){
            if(prev.left == head){
                prev.left = null;
                return root;
            }else{
                prev.right = null;
                return root;
            }
        }

        let delNode = head;

        if(head.left){
            let curr = head.left;
            let parent = head;

            while(curr.right){
                parent = curr;
                curr = curr.right;
            }

            delNode.val = curr.val;

            if(parent === head){
                parent.left = curr.left;
            }else{
                parent.right = curr.left;
            }

        }else if(head.right){
            let curr = head.right;
            let parent = head;

            while(curr.left){
                parent = curr;
                curr = curr.left;
            }

            delNode.val = curr.val;

            if(parent === head){
                parent.right = curr.right;
            }else{
                parent.left = curr.right;
            }
        }
        
        return root;
    }
}
