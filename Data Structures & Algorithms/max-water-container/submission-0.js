class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let l = 0;
        let r = heights.length-1;
        let max = 0;
        
        while(l<r){
            const w = r-l;
            const h = (heights[l]>heights[r]) ? heights[r] : heights[l];

            max = ((w*h) > max) ? (w*h) : max;

            if (heights[l]>heights[r]){
                r--
            }else{
                l++
            }
        } 
        return max;
    }
}
