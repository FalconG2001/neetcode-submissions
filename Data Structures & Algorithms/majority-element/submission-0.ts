class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums: number[]): number {
        const len = nums.length;
        const mid = Math.floor(len / 2);
        const sorted = nums.sort((a, b) => a - b);

        return sorted[mid];
    }
}
