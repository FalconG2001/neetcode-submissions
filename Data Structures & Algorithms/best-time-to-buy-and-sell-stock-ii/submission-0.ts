class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        const len = prices.length;
        if(len === 0 || len === 1) return 0;
        let max = 0;
        let currMax = 0, i = 0, j = 1;

        while(i < len && j < len){
            while(j < len && prices[j - 1] < prices[j]){
                const tempMax = prices[j] - prices[i];
                currMax = Math.max(currMax, tempMax);
                j++;
            }
            console.log({currMax});
            max += currMax;
            i = j;
            j = i + 1;
            currMax = 0;
            console.log({max, i, j});
        }

        return max;
    }
}
