class Solution {
    res = new Array() as number[][]
    /**
     * @param {number[][]} matrix
     * @return {number[][]}
     */
    transpose(matrix: number[][]): number[][] {
        const rowLen = matrix.length;
        if(rowLen === 0) return [];
        const colLen = matrix[0].length;

        for(let i = 0; i < colLen; i++){
            const temp = new Array(rowLen).fill(0);
            this.res.push(temp);
        }

        for(let i = 0; i < rowLen; i++) {
            for(let j = 0; j < colLen; j++){
                this.res[j][i] = matrix[i][j];
            }
        }

        return this.res;
    }
}
