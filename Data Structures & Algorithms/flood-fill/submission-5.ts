class Solution {
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(image: number[][], sr: number, sc: number, color: number): number[][] {
        if (image.length === 0) return [];

        const prevColor = image[sr][sc];
        const rowLen = image.length;
        const colLen = image[0].length;
        
        const stack = new Array([sr, sc]);

        while (stack.length > 0) {
            const [r, c] = stack.pop();

            if (
                prevColor === color ||
                r < 0 ||
                c < 0 ||
                r >= rowLen ||
                c >= colLen ||
                image[r][c] !== prevColor
            ) {
                continue;
            }

            image[r][c] = color;

            stack.push([r + 1, c]);
            stack.push([r - 1, c]);
            stack.push([r, c + 1]);
            stack.push([r, c - 1]);
        }

        return image;
    }
}
