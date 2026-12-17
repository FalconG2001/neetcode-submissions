/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        let slow = head;
        let fast = head.next;
        
        while(fast?.next && fast?.next?.next){
            slow = slow.next;
            fast = fast?.next ?? null;
            fast = fast?.next ?? null;
        }

        let stack = new Array<number>();
        let p = slow;
        let q = slow.next;

        while(q){
            stack.push(q.val);
            let temp = q;
            q = q.next;
            p.next = q;
            temp.next = null;
            temp = null;
        }

        p = head;
        while(p.next){
            const newNode = new ListNode(stack.pop());
            q = p?.next ?? null;
            newNode.next = q;
            if(p){
                p.next = newNode;
            }
            p = q;
        }

        q = null;

        while(stack.length !== 0){
            const newNode = new ListNode(stack.pop());
            p.next = newNode;
            p = p.next;
        }
    }
}
