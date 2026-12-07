class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums: number[]): number {
        let len = nums.length;
        let xorr = len;

        for(let i = 0; i < len; i++){
            xorr ^= i;
            xorr ^= nums[i];
        }

        return xorr;
    }
}
