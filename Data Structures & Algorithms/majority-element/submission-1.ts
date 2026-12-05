class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums: number[]): number {
        const len = nums.length;
        const mid = Math.floor(len / 2);
        nums.sort((a, b) => a - b);

        return nums[mid];
    }
}
