/**
 * ý tưởng 
 * xêp mảng theo thứ tự giảm dần, sau đó lấy 2 phần tử đầu tiên cộng lại với nhau
 */

let input = [1, 4, 2, 3, 5, 10, 6, 7, 8, 9];

function sumOfTopTwoIntegers(arr) {

    if (arr.length < 2) {
        throw new Error("Array must contain at least two numbers");
    }

    const sorted = [...arr].sort((a, b) => b - a);

    return sorted[0] + sorted[1];
}


console.log(sumOfTopTwoIntegers(input));