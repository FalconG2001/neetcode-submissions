class Solution {
    cache = new Map<number, number>();
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n: number): number {
        if(n >= 0 && n <= 2) return n;
        else if(n < 0) return 0;
        else if(this.cache.get(n)) return this.cache.get(n);
        else{
            const ways = this.climbStairs(n - 1) + this.climbStairs(n - 2);
            this.cache.set(n, ways);
            return ways
        }
    }
}
