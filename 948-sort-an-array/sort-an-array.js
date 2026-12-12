/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function (nums) {
    if (nums.length <= 1) return nums;
    let mid = Math.floor(nums.length / 2);
    let left = sortArray(nums.slice(0, mid));
    let right = sortArray(nums.slice(mid));

    return merge(left, right);

    function merge(left, right) {
        let i = 0;
        let j = 0;
        let answer = [];

        while (i < left.length && j < right.length) {

            if (left[i] < right[j]) {
                answer.push(left[i])
                i++;
            }
            else {
                answer.push(right[j])
                j++;
            }
        }
        return [...answer, ...left.slice(i), ...right.slice(j)];
    }

};