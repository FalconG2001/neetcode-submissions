class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let currMax = 0, max = 0;

        for(let num of nums){
            if(num === 1) {currMax++;}
            else{
                currMax = 0;
            }
            max = Math.max(currMax, max);
        }

        return max;
    }
}
