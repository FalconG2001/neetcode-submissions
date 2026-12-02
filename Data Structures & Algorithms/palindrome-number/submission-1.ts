class Solution {
    /**
     * @param {number} x
     * @return {boolean}
     */
    isPalindrome(x: number): boolean {
        const str = JSON.stringify(x);
        const num = str.split("");
        let l = 0, r = num.length - 1;
        while(l <= r){
            if(num[l] !== num[r]) return false;
            l++;
            r--;
        }

        return true;
    }
}
