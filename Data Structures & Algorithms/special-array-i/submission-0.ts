class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    isArraySpecial(nums: number[]): boolean {
        const len = nums.length;
        if(len === 1) return true;

        let i = 0, j =1;

        while(j < len){
            const temp1 = nums[i] % 2;
            const temp2 = nums[j] % 2;
            if(temp1 === temp2) return false;
            i++;
            j++;
        }

        return true;
    }
}
