class Solution {
    /**
     * Maintain two monotonic stacks. one for increasing heights and another for decreasing heights.
     * When height is decreasing we dont have to calculate the area. but when it is increasing we have to calculate for each and every height increase.
     * When height is increasing, lets say by 1 unit, we will pop that from increasing monotonic stack and pop one from decreasing monotonic stack, We will calculate the area with those two heights and distance between them. If the height of increasing monotonic pop is less than height of decreasing pop, then we calculate the area add it and push the decreasing height again. If the increasing height is greater than or equal to, then we pop both heights and calculate the area.
     * We have to somehow keep track of last increasing height where the area is calculated and we have to minus that height in next calculation.
     */
    
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number{
    const stack = []; // stores indices
    let water = 0;

    for (let right = 0; right < height.length; right++) {

        // We found a right boundary taller than the valley
        while (
            stack.length > 0 &&
            height[right] > height[stack[stack.length - 1]]
        ) {
            // This is the bottom/valley
            const bottom = stack.pop();

            // No left boundary exists
            if (stack.length === 0) {
                break;
            }

            // The new top is the left boundary
            const left = stack[stack.length - 1];

            // Distance between the two boundaries
            const width = right - left - 1;

            // Height of the trapped water
            const waterHeight =
                Math.min(height[left], height[right]) - height[bottom];

            water += width * waterHeight;
        }

        // Current bar becomes a potential left boundary
        stack.push(right);
    }

    return water;
}
}
