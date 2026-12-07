class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        let curr = 0;
        nums.sort((a, b) => a - b);
        for (let i = 0; i <= nums.length; i++){
            if(curr !== nums[i]) return curr;
            curr++;
        }
    }
}
