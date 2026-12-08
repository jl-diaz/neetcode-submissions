class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        if (s.length % 2 !== 0) return false;

        const pila = [];
        const pares = {
            ')': '(',
            ']': '[',
            '}': '{'
        };

        for (const char of s){
            if (char in pares){
                if (pila.pop() !== pares[char]) {
                    return false;
                }
            }else{
                pila.push(char)
            }
        }

        return pila.length === 0 
    }
}
