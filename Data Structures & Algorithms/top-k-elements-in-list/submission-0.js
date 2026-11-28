class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let result=[];
        const frequence = new Map();
        for (let num of nums) {
            if (frequence.has(num)){
                frequence.set(num, frequence.get(num)+1);
            }else{
                frequence.set(num, 1);
            }
        }
        let ordenado = Array.from(frequence.entries());
        ordenado.sort((a,b) => b[1] - a[1]);
        for (let i=0; i<k; i++){
            result.push(ordenado[i][0]);
        }
        return result;
    }
}
