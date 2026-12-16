class Solution {
    /**
     * @param {number} columnNumber
     * @return {string}
     */
    convertToTitle(columnNumber: number): string {
        let excel = "";
        let col = columnNumber;

        while(col > 0) {
            const currVal = this.getChar((col % 26 || 26) + 64);
            excel = currVal + excel;
            col = Math.floor((col === 26 ? col - 1 : col) / 26);
            console.log({currVal, excel, col})
        }

        return excel;
    }

    getChar(num: number): string{
        return String.fromCharCode(num);
    }
}
