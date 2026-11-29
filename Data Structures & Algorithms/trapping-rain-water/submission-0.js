class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let l = 0;
        let r = height.length - 1;
        let maxL = height[l];
        let maxR = height[r];
        let count = 0;

        while (l < r) {
            if (maxL < maxR) {
                l++;
                maxL = Math.max(maxL, height[l]);
                count += maxL - height[l];
            } else {
                r--;
                maxR = Math.max(maxR, height[r]);
                count += maxR - height[r];
            }
        }

        return count;
    }
}
