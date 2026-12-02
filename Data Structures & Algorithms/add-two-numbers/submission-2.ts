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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode {
        let sum = null as ListNode | null;
        let h1 = l1, h2 = l2, s1 = sum;
        let carry = 0;

        while(h1 || h2){
            const tmp = (h1?.val || 0) + (h2?.val || 0) + carry;
            const tmpSum = tmp % 10;
            carry = Math.floor(tmp / 10);
            const newNode = new ListNode(tmpSum);
            if(s1) {
                s1.next = newNode
                s1 = s1.next;
            }else{
                sum = newNode;
                s1 = sum;
            }
            h1 = h1?.next ?? null;
            h2 = h2?.next ?? null;
            if(carry > 0 && h1 === null && h2 === null){
                s1.next = new ListNode(carry);
            }
        }

        return sum;
    }
}
