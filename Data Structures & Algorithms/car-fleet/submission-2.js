class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const pairs = [];
        const pila = []

        for (let i=0; i<position.length; i++){
            pairs.push([position[i], speed[i]]);
        }
        pairs.sort((a, b) => b[0] - a[0]);

        for (let j=0; j<position.length; j++){
            const time = (target - pairs[j][0]) / pairs[j][1];
            pila.push(time);

            if (pila.length >= 2 && pila[pila.length-1] <= pila[pila.length-2] ){
                pila.pop()
            }
        }

        return pila.length
    }
}
