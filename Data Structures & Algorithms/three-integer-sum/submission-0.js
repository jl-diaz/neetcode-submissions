class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums.sort((a, b) => a - b);
        let result = [];

        for (let i = 0; i < nums.length - 2; i++) {
            if (i > 0 && nums[i] === nums[i - 1]) continue;
            if (nums[i] > 0) break;

            let l = i + 1;
            let r = nums.length - 1;

            while (l < r) {
                const suma = nums[i] + nums[l] + nums[r];

                if(suma===0){
                    result.push([nums[i], nums[l], nums[r]]);     
                    while (nums[l] === nums[l + 1] && l < r) {l++;}
                    while (nums[r] === nums[r - 1] && l < r) {r--;}
                    l++;
                }
                if (suma > 0) r--;
                if (suma < 0) l++;
            }
        }
        return result;
    }
}
