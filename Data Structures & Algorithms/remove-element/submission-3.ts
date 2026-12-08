class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums: number[], val: number): number {
        const len = nums.length;
        let i = 0, j = 1;
        let k = 0;

        for(i = 0; i < len; i++){
            if(nums[i] === val){
                j = Math.max(i + 1, j);
                while(j < len && nums[j] === val){
                    j++;
                }
                if(j >= len) break;
                const temp = nums[i];
                nums[i] = nums[j];
                nums[j] = temp;
            }
            k++;
        }

        return k;
    }

    /**
     * initialize with i = 0 and j = 1
     * use i to find the val to remove and use j to find the next val which is not "val" and swap it. Repeat it till j < len
     * calculate the len - i as k on each iteration
     * return k
     */
}
