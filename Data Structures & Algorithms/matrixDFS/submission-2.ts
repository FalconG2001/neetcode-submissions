
class Solution {
    countPaths(grid: number[][]): number {
        if (grid.length === 0 || grid[0].length === 0) return 0;

        const rows = grid.length;
        const cols = grid[0].length;

        if (grid[0][0] === 1 || grid[rows - 1][cols - 1] === 1) {
            return 0;
        }

        const directions = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1]
        ];

        const visited = new Set<string>(["0,0"]);

        const stack = [{
            r: 0,
            c: 0,
            direction: 0
        }];

        let count = 0;

        while (stack.length > 0) {
            const current = stack[stack.length - 1];

            if (current.r === rows - 1 && current.c === cols - 1) {
                count++;
                stack.pop();
                visited.delete(`${current.r},${current.c}`);
                continue;
            }

            if (current.direction === 4) {
                stack.pop();
                visited.delete(`${current.r},${current.c}`);
                continue;
            }

            const [dr, dc] = directions[current.direction];
            current.direction++;

            const nr = current.r + dr;
            const nc = current.c + dc;

            const key = `${nr},${nc}`;

            if (
                nr < 0 || nc < 0 ||
                nr >= rows || nc >= cols ||
                grid[nr][nc] === 1 ||
                visited.has(key)
            ) {
                continue;
            }

            visited.add(key);

            stack.push({
                r: nr,
                c: nc,
                direction: 0
            });
        }

        return count;
    }
}
