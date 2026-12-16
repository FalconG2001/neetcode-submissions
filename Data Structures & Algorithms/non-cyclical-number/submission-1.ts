class Solution {
    mem = new Map<number, number>();
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n: number): boolean {
        const num = this.makeNum(n);
        if(num === 1) return true;
        else if(this.mem.get(num)) return false;
        else{
            this.mem.set(num, n);
            return this.isHappy(num);
        }
    }

    makeNum(n: number): number {
        const nums = String(n).split("").map((a) => Number(a));
        return nums.reduce((acc, curr) => acc + (curr**2), 0);
    }
}
