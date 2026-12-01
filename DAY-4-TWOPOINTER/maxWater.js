// You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).

// Find two lines that together with the x-axis form a container, such that the container contains the most water.

// Return the maximum amount of water a container can store.

// Notice that you may not slant the container.
// Example1:
// Input: height = [1,8,6,2,5,4,8,3,7]
// Output: 49
// Explanation: The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water (blue section) the container can contain is 49.

// Example 2:
// Input: height = [1,1]
// Output: 1

//bruteforce
function maxWaterByBruteForce(height){
    let maxArea = 0;
    for(let i=0;i<height.length;i++){
        for(let j=0;j<height.length;j++){
            const width = j-i;
            const minHeight = Math.min(height[i], height[j]);

            const area = width * minHeight;
            maxArea = Math.max(maxArea, area);
        }
    }
    return maxArea;
}
let input = [1,8,6,2,5,4,8,3,7]
console.log('Area to fill maxWater', maxWaterByBruteForce(input));
input = [1,1];
console.log('Area to fill maxWater', maxWaterByBruteForce(input));

//Two Pointer + Opposite direction+greedy pointer movement
function maxWaterByTwoPointer(heights){
    let left=0;
    let right= heights.length-1;
    let maxArea=0;
    while(left<right){
        const width = right-left;
        const minHeight = Math.min(heights[left], heights[right]);
        let area = width * minHeight;
        maxArea = Math.max(maxArea, area);

        if(heights[left] < heights[right]){
            left++;
        }else{
            right--;
        }
    }
    return maxArea;
}
input = [1,8,6,2,5,4,8,3,7]
console.log('Area to fill maxWater', maxWaterByTwoPointer(input));
input = [1,1];
console.log('Area to fill maxWater', maxWaterByTwoPointer(input));
