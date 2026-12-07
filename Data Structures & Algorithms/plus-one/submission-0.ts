class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits: number[]): number[] {
        const num = String(Number(digits.join("")) + 1)
        
        return num.split("").map((a) => Number(a));
    }
}
