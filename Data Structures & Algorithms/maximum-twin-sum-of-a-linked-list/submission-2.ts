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
        const arr = new Array() as number[];
        let temp = head;
        let max = 0;

        while(temp) {
            arr.push(temp.val);
            temp = temp.next;
        }

        let l = 0, r = arr.length - 1;
        while(l < r){
            max = Math.max(arr[l] + arr[r], max);
            l++;
            r--;
        }

        return max;
    }
}
