///////////////////////////////////////////////////////////////////////////////
// 1.
function shoppingList () {
    const shoppingList = ["Milk", "Bread", "Eggs"];
    shoppingList.push("Cheese");
    shoppingList.unshift("Water");
    console.log(`after adding: ${shoppingList.join(" , ")}`);
    console.log(`items count: ${shoppingList.length}`);
    console.log(`removed: ${shoppingList.pop()}`);
    console.log(`removed: ${shoppingList.shift()}`);
    console.log(`final list: ${shoppingList.join(" , ")}`);
    console.log(`items count: ${shoppingList.length}`);
}
shoppingList()
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// 2.
function findItem (arr, item) {
    arr.includes(item)? console.log(`${item} found at index ${arr.indexOf(item)}`) : console.log(`${item} not found`)
    
}
let drinks = ["Water", "Juice", "Cola", "Tea"];
findItem(drinks, "Cola");
findItem(drinks, "Coffee");
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// 3.
function gradesReport (arr) {
    let sum = 0;
    let passed = 0;
    let failed = 0;
    let max = arr[0];
    let min = arr[0];

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        (arr[i] >= 50)? passed += 1 : failed += 1;
        if (arr[i] > max) {max = arr[i]};
        if (arr[i] < min) {min = arr[i]};
    }

    console.log(`sum: ${sum}`);
    console.log(`average ${(sum / arr.length).toFixed(2)}`);
    console.log(`Highest: ${max}`);
    console.log(`Lowest: ${min}`);
    console.log(`passed ${passed}`);
    console.log(`failed ${failed}`);
}
let grades = [85, 42, 90, 67, 30, 78, 55];
gradesReport(grades)
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// 4.
function reverseArray (arr) {
    let sortedArray = []
    for (let i = arr.length - 1; i >= 0; i--) {
        sortedArray.push(arr[i])
    }
    console.log(`my reverse: ${sortedArray}`)
    console.log(`original after my function: ${arr}`)
}
let numberss = [1, 2, 3, 4, 5];
reverseArray(numberss)
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// 5.
function removeDuplicates (arr) {
    let count = 0;
    const unique = [];
    for (let i of arr) {
        if (unique.includes(i)) {
            count += 1;
        } else {
            unique.push(i);
        }
    }
    return [unique, count]
}
let numbers = [1, 2, 2, 3, 4, 4, 4, 5, 1];
let [array, count] = removeDuplicates(numbers)
console.log(`unique: ${array}`)
console.log(`removed: ${count} items`)
console.log("#################################################")
