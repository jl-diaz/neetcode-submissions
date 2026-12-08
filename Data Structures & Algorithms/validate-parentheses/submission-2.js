class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const len = s.length;
        if (len < 2) {
            return false;
        }

        const stack = [];
        for (let i = 0; i < len; i++) {
            const char = s[i];
            switch (char) {
                case '(':
                    // fallthrough
                case '[':
                    // fallthrough
                case '{':
                    stack.push(char);
                    continue;
                case ')':
                    if (stack.pop() !== '(') {
                        return false;
                    }

                    continue;
                case ']':
                    if (stack.pop() !== '[') {
                        return false;
                    }

                    continue;
                case '}':
                    if (stack.pop() !== '{') {
                        return false;
                    }

                    continue;
                default:
                    // We should never land here but to be safe
                    continue;
            }
        }

        return stack.length === 0;
    }
}
