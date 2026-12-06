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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {
        let temp1 = list1, temp2 = list2;
        let newList = new ListNode() as ListNode | null;
        let temp3 = newList;

        while(temp1 !== null && temp2 !== null) {
            if(temp1.val > temp2.val){
                temp3.next = new ListNode(temp2.val);
                temp3 = temp3.next;
                temp2 = temp2.next;
            }else if(temp1.val < temp2.val){
                temp3.next = new ListNode(temp1.val);
                temp3 = temp3.next;
                temp1 = temp1.next;
            }else if(temp1.val === temp2.val){
                temp3.next = new ListNode(temp1.val);
                temp3 = temp3.next;
                temp3.next = new ListNode(temp2.val);
                temp3 = temp3.next;
                temp2 = temp2.next;
                temp1 = temp1.next;
            }
        }

        while(temp2 !== null){
            temp3.next = new ListNode(temp2.val);
            temp3 = temp3.next;
            temp2 = temp2.next;
        }

        while(temp1 !== null){
            temp3.next = new ListNode(temp1.val);
            temp3 = temp3.next;
            temp1 = temp1.next;
        }

        return newList.next;
    }
}
