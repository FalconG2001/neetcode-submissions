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
        const stack = new Array() as number[];
        const queue = new Array() as number[];

        if(!head) return 0;

        let f = head.next;
        let s = head;
        while(f && f.next) {
            f = f.next.next;
            s = s.next;
        }

        let temp = head;
        while(temp !== s.next) {
            stack.push(temp.val);
            temp = temp.next;
        }

        while(temp){
            queue.push(temp.val);
            temp = temp.next;
        }

        // queue.reverse();
        const len = stack.length;

        for(let i = 0; i <= len - 1; i++){
            const sum = stack.pop() + queue[i];
            max = Math.max(sum, max);
        }


        return max;
    }
}
