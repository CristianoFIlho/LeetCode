/**
 * Counts the number of valid starting position and direction combinations
 * that can reduce all array elements to zero.
 * 
 * Algorithm:
 * 1. Find all positions where nums[i] == 0 (valid starting positions)
 * 2. For each starting position, try both directions (left and right)
 * 3. Simulate the process and check if all elements become zero
 * 
 * Time Complexity: O(n^2 * m) where n is array length, m is sum of elements
 * Space Complexity: O(n) for the array copy during simulation
 */
function countValidSelections(nums: number[]): number {
    let count = 0;
    const n = nums.length;
    
    // Try each position where nums[i] == 0 as a starting position
    for (let i = 0; i < n; i++) {
        if (nums[i] === 0) {
            // Try moving left (direction = -1)
            if (simulate(nums, i, -1)) {
                count++;
            }
            // Try moving right (direction = 1)
            if (simulate(nums, i, 1)) {
                count++;
            }
        }
    }
    
    return count;
}

/**
 * Simulates the process of moving through the array and decrementing values.
 * 
 * Process:
 * - If curr is out of bounds [0, n-1], stop
 * - If nums[curr] == 0, move in current direction
 * - If nums[curr] > 0, decrement it, reverse direction, then move
 */
function simulate(nums: number[], start: number, direction: number): boolean {
    // Create a copy to avoid modifying the original array
    const arr = [...nums];
    let curr = start;
    let dir = direction;
    
    // Continue until we move out of bounds
    while (curr >= 0 && curr < arr.length) {
        if (arr[curr] === 0) {
            // Move in the current direction without changing anything
            curr += dir;
        } else {
            // arr[curr] > 0
            // Decrement the current element
            arr[curr]--;
            // Reverse direction
            dir = -dir;
            // Move in the new direction
            curr += dir;
        }
    }
    
    // Check if all elements are zero
    for (const num of arr) {
        if (num !== 0) {
            return false;
        }
    }
    
    return true;
};