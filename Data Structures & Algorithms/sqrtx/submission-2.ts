class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    mySqrt(x: number): number {
        let l = 0, r = x, res = 0;

        while(l <= r){
            const mid = l + Math.floor((r - l) / 2);

            if(mid * mid === x) {
                return mid;
            }else if(mid * mid > x) {
                r = mid - 1;
            }else{
                l = mid + 1;
                res = mid;
            }
        }

        return res;
    }
}
