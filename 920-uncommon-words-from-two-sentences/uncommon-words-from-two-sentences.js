/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[]}
 */
var uncommonFromSentences = function(s1, s2) {
    let words = (s1 + " " + s2).split(" ");

    let map = new Map();

    for (let word of words) {
        map.set(word, (map.get(word) || 0) + 1);
    }

    let result = [];

    for (let [word, count] of map) {
        if (count === 1) {
            result.push(word);
        }
    }

    return result;
};