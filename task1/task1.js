let Input = ['arr', 'ab', 'abc', 'cd', 'def', 'ghrr', 'jkl', 'mn', 'opq', 'r']

/**
 * 
 * ý tưởng
 * đếm tần suất xuất hiện của độ dài chuỗi, sau đó tìm độ dài có tần suất lớn nhất,
 *  cuối cùng lọc ra các chuỗi có độ dài đó
 */
function mostFrequentLength(arr) {

    let freq = {};

    arr.forEach(str => {
        let len = str.length;
        freq[len] = (freq[len] || 0) + 1;
    });

    let maxFreq = 0;
    let targetLen = 0;

    for (let len in freq) {
        if (freq[len] > maxFreq) {
            maxFreq = freq[len];
            targetLen = len;
        }
    }

    return arr.filter(str => str.length == targetLen);
}

console.log(mostFrequentLength(Input));