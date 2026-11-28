class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const vistos = new Set();
        for (let num of nums){
            if (vistos.has(num)) return true;
            vistos.add(num);
        }
        return false;
    }
}
