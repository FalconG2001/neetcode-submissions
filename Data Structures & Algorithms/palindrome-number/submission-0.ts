class Solution {
    /**
     * @param {number} x
     * @return {boolean}
     */
    isPalindrome(x: number): boolean {
        const str = JSON.stringify(x);
        const revStr = str.split("").reverse().join("");

        return str === revStr;
    }
}
