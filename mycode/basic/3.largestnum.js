// largest number
const numbers = [10, 45, 23, 89, 12, 67];

function largestNumber(arr) {
    let largest = -Infinity
    for (const num of arr) {
        if (num > largest) {
            largest = num
        }
    }
    return largest
}

const result = largestNumber(numbers)
console.log(result)

// built in
const largest = Math.max(...numbers);



// secondLargest largest


function secondLargestLargest(arr) {

    let firstLargest = -Infinity
    let secondLargest = -Infinity

    for (let i = 0; i <= arr.length - 1; i++) {
        if (arr[i] > firstLargest) {
            secondLargest = firstLargest
            firstLargest = arr[i]
        } else if (arr[i] > secondLargest && arr[i] < firstLargest) {
            secondLargest = arr[i]
        }
    }

    return secondLargest === -Infinity ? undefined : secondLargest
}

const secondLargestlargst = secondLargestLargest(numbers)
console.log(secondLargestlargst)