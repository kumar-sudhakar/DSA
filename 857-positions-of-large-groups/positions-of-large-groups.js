/**
 * @param {string} s
 * @return {number[][]}
 */

var largeGroupPositions = function(s) {
    let ans = [];
    let start = 0;

    for (let i = 1; i <= s.length; i++) {

        if (s[i] !== s[start]) {

            if (i - start >= 3) {
                ans.push([start, i - 1]);
            }

            start = i;
        }
    }

    return ans;
};
