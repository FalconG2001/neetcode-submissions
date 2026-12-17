class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    searchInsert(nums: number[], target: number): number {
        const len = nums.length;
        let l = 0, r = len - 1;

        while(l < len && r < len && l <= r){
            const mid = Math.floor((l + r) / 2);
            if(nums[mid] === target) return mid;
            else if(l === r){
                if(nums[l] > target) return l;
                else if(nums[l] < target) return l + 1;
            }
            else if(nums[mid] > target) {
                r = mid - 1;
            }else if(nums[mid] < target){
                l = mid + 1;
            }
        }

        console.log("Hi broooo", {l, r});

        return l;
    }
}
