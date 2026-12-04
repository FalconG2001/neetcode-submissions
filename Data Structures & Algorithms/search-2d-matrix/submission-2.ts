class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        const rowLen = matrix.length;
        const colLen = matrix[0] ? matrix[0].length : 0;
        if(rowLen === 0 || colLen === 0) return false;
        let targetRow = 0;

        for(let i = 0; i < matrix.length; i++) {
            if(this.inRange(matrix[i], target)){
                targetRow = i;
                break;
            }
        }

        let l = [targetRow, 0], r = [targetRow, colLen - 1];

        while(l[1] <= r[1]){
            const mid = Math.floor((l[1] + r[1]) / 2);

            if(matrix[targetRow][mid] < target){
                l[1] = mid + 1;
            }else if(matrix[targetRow][mid] > target){
                r[1] = mid - 1;
            }else {
                return true;
            }
        }

        return false;
    }

    inRange(matrix: number[], target: number): boolean {
        let firstNum = matrix[0];
        let lastNum = matrix[matrix.length - 1];

        if(target <= lastNum && target >= firstNum){
            return true;
        }

        return false;
    }
}
