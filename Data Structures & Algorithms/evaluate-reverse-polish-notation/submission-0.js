class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const pila = [];
        let a = 0;
        let b = 0; 
        for (let token of tokens){
            switch (token){
                case '+':
                    b = pila.pop();
                    a = pila.pop();
                    pila.push(a+b);
                    break;
                case '*':
                    b = pila.pop();
                    a = pila.pop();
                    pila.push(a*b);
                    break;
                case '-':
                    b = pila.pop();
                    a = pila.pop();
                    pila.push(a-b);
                    break;
                case '/':
                    b = pila.pop();
                    a = pila.pop();
                    pila.push(Math.trunc(a / b));
                    break;
                default:
                    pila.push(parseInt(token));
                    break;
            }
        }
        return pila[0];
    }
}
