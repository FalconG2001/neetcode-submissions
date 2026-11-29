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
     * @return {number}
     */
    pairSum(head: ListNode | null): number {
        let max = 0;
        let f = head, s = head;
        let prev = null;

        while(f && f.next){
            f = f.next.next;
            const tmp = s.next;
            s.next = prev;
            prev = s;
            s = tmp;
        }

        while(prev && s){
            max = Math.max(prev.val + s.val, max);
            prev = prev.next;
            s = s.next;
        }

        return max;
    }
}
