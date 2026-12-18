class Solution {
    roman = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };
    combi = {
        IV: 4,
        IX: 9,
        XL: 40,
        XC: 90,
        CD: 400,
        CM: 900,
    };

    /**
     * @param {string} s
     * @return {number}
     */
    romanToInt(s: string): number {
        const len = s.length;
        let sum = 0;
        let i = 0;

        while (i < len) {
            const condition =
                (s[i] === "I" && (s[i + 1] === "V" || s[i + 1] === "X")) ||
                (s[i] === "X" && (s[i + 1] === "L" || s[i + 1] === "C")) ||
                (s[i] === "C" && (s[i + 1] === "D" || s[i + 1] === "M") && i + 1 < len);

            if (condition) {
                sum += this.combi[`${s[i]}${s[i + 1]}`];
                i += 2;
            } else {
                sum += this.roman[s[i]];
                i++;
            }
        }

        return sum;
    }
}
