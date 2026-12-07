class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isPowerOfFour(n: number): boolean {
        if(n === 0) return false;
        if(n === 1) return true;
        let num = 4;
        while(num <= n){
            if(num === n) return true;
            num *= 4;
        }

        return false;
    }
}
