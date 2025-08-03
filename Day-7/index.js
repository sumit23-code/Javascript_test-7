// 5. Rotate Array by K (Easy to Moderate)
// Problem:
// Write a function to rotate an array to the right by k steps.
// Example Input:
// rotateArray([1, 2, 3, 4, 5, 6, 7], 3);
// Example Output:
// [5, 6, 7, 1, 2, 3, 4]
// Note: Do not use .splice() or .slice() if you want to challenge students on logic.



function rotateArray(arr, k) {

    if (arr.length === 0) return arr;
    k = k % arr.length; 

    let n = arr.length;
    let rotatedArray = new Array(n);

    for (let i = 0; i < n; i++) {
        rotatedArray[(i + k) % n] = arr[i];
    }

    return rotatedArray;
}
console.log(rotateArray([1, 2, 3, 4, 5, 6, 7], 3));


