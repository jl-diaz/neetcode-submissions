class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let max=0;
        const set = new Set(nums);
        if(nums.length===0) return 0

        for (let num of set){
            if (set.has(num - 1)) continue;

            let newNum=num;
            let count = 1;

            while(set.has(newNum+1)){
                newNum+=1;
                count+=1
            }

            max=Math.max(max, count);
        }

        return max;
    }
}
