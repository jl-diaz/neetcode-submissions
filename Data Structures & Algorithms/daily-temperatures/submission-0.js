class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const result = new Array(temperatures.length).fill(0);
        const data = [];

        for (let i = 0; i < temperatures.length; i++){
            while (data.length !== 0 && temperatures[i]> temperatures[data[data.length - 1]]){
                const prevIndex = data.pop();
                result[prevIndex] = i - prevIndex;
            }
            data.push(i);
        }

        return result
    }
}
