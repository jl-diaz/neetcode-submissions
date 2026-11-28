class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const visto = new Map();
        if(s.length!==t.length) return false;
        for (let i=0; i<s.length; i++){
            visto.set(s[i], (visto.get(s[i]) ?? 0) + 1);
        }
        for (let i=0; i<t.length; i++){
            const count = (visto.get(t[i]) ?? 0) - 1;
            if (count < 0) return false;
            visto.set(t[i], count);
        }
        return true;
    }
}
