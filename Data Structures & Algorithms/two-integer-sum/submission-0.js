class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const vistos = new Map();

        for (let i=0; i<nums.length; i++){
            const needed=target-nums[i];
            if (vistos.has(needed)){
                return [vistos.get(needed),i];
            }
            vistos.set(nums[i],i);
        }
    }
}
