class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rows = Array.from({ length: 9 }, () => new Set());
        const cols = Array.from({ length: 9 }, () => new Set());
        const boxes = Array.from({ length: 9 }, () => new Set());

        for (let c=0; c<board.length; c++){
            for (let r=0; r<board.length; r++){
                const val = board[r][c];
                if(val==="."){
                    continue;
                }
                const boxIdx = Math.floor(r / 3) * 3 + Math.floor(c / 3);
                if (rows[r].has(val) || cols[c].has(val) || boxes[boxIdx].has(val)){
                    return false;
                }
                rows[r].add(val);
                cols[c].add(val);
                boxes[boxIdx].add(val);
            }
        }
        return true;
    }
}
