class Solution {
    visit = new Set<string>();
    /**
     * @param {number[][]} grid
     * @returns {number}
     */
    countPaths(grid: number[][]): number {
        if(grid.length === 0) return 0;
        return this.dfs(grid, 0, 0);
    }

    dfs(grid: number[][], r: number, c: number): number{
        const key = `${r}, ${c}`;
        if(r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || this.visit.has(key) || grid[r][c] === 1){
            return 0;
        }

        if(r === grid.length - 1 && c === grid[0].length - 1){
            return 1;
        }

        this.visit.add(key);
        let count = 0;

        count += this.dfs(grid, r + 1, c);
        count += this.dfs(grid, r - 1, c);
        count += this.dfs(grid, r, c + 1);
        count += this.dfs(grid, r, c - 1);

        this.visit.delete(key);

        return count;
    }
}
