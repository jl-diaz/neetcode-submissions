class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const result = new Map();
        for (let str of strs){
            const newStr = str.split('').sort().join('');
            if (result.has(newStr)){
                result.get(newStr).push(str);
            }else{
                result.set(newStr, [str]);
            }
        }
        return Array.from(result.values());
    }
}
