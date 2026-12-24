class Solution {
    visit = new Set<string>();
    /**
     * @param {number[][]} image
     * @param {number} sr
     * @param {number} sc
     * @param {number} color
     * @return {number[][]}
     */
    floodFill(
        image: number[][],
        sr: number,
        sc: number,
        color: number,
    ): number[][] {
        if(image.length === 0) return [];
        
        return this.floodFillFn(image, sr, sc, color, image[sr][sc]);
    }

    floodFillFn(
        image: number[][],
        sr: number,
        sc: number,
        color: number,
        prevColor: number
    ): number[][] {
        const minRC = Math.min(sr, sc);
        if(prevColor === color || this.visit.has(`${sr}, ${sc}`) || minRC < 0 || sr >= image.length || sc >= image[0].length || image[sr][sc] !== prevColor){
            return image;
        }

        this.visit.add(`${sr}, ${sc}`);

        if(image[sr][sc] === prevColor) {
            image[sr][sc] = color;
        }

        this.floodFillFn(image, sr + 1, sc, color, prevColor);
        this.floodFillFn(image, sr - 1, sc, color, prevColor);
        this.floodFillFn(image, sr, sc + 1, color, prevColor);
        this.floodFillFn(image, sr, sc - 1, color, prevColor);

        return image;
    }
}
