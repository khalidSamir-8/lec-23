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

///////////////////////////////////////////////////////////////////////////////
// 6.
function songs(arr, newArr) {
    let topThree = arr.slice(0, 3);
    console.log("Top three: " + topThree.join(" | "));
    arr.splice(arr.indexOf("Song C"), 1);
    arr.splice(1, 0, "Song X");
    let finalPlaylist = arr.concat(newArr);
    console.log(`Final playlist: ${finalPlaylist.join(" | ")}`);
    console.log(`Songs count: ${finalPlaylist.length}`);
}
let playlist = ["Song A", "Song B", "Song C", "Song D", "Song E"];
let newSongs = ["Song Y", "Song Z"];
songs(playlist, newSongs)
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// 7.
function srt (arr) {
    let copy = arr.slice(0, arr.length)
    console.log("A to Z: " + copy.sort().join(", "))
    console.log("Z to A: " + copy.reverse().join(", "))
    console.log("original: " + arr.join(", "))
    console.log(`First: ${copy.at(-1)}`)
    console.log(`Last: ${copy[0]}`)
    let count = 0
    for (let i of arr) {
        if (i.length > 4) {
            count += 1
        }
    }
    console.log(`Names longer than 4 letters: ${count}`)
}
let students = ["Omar", "Ahmed", "Sara", "Mona", "Karim"];
srt(students)
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// 8.
function sentenceInfo(sentence) {
    let array = sentence.split(" ")
    console.log(`words: ${array.length}`)
    console.log(`first: ${array[0]} | Last: ${array.at(-1)}`)
    const reversed = []
    let longest = array[0]
    for (let i = array.length - 1; i >= 0; i--) {
        reversed.push(array[i])
        if (array[i].length > longest.length) {longest = array[i]}
    }
    console.log(`longest word: ${longest}`)
    console.log(`reversed: ${reversed.join(" ")}`)
}
sentenceInfo("I love learning JavaScript");
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// 9.
    function isPalindrome(word) {
    let original = word.toLowerCase();
    let reversed = original.split("").reverse().join("");
    return original == reversed;
}
console.log(isPalindrome("level"));
console.log(isPalindrome("Racecar"));
console.log(isPalindrome("hello"));
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// 10.
function commonStudents(a, b) {
    let result = [];
    for (let i = 0; i < a.length; i++) {
        if (b.includes(a[i])) {result.push(a[i]);}
    }
    return result;
}

function onlyIn(a, b) {
    let result = [];
    for (let i = 0; i < a.length; i++) {
        if (!b.includes(a[i])) {result.push(a[i]);}
    }
    return result;
}

function allStudents(a, b) {
    let combined = a.concat(b);
    [combined] = removeDuplicates(combined);
    return combined;
}

let classA = ["Ali", "Mona", "Omar", "Sara"];
let classB = ["Sara", "Hassan", "Ali", "Nour"];

let common = commonStudents(classA, classB);
let inAOnly = onlyIn(classA, classB);
let inBOnly = onlyIn(classB, classA);
let all = allStudents(classA, classB);

console.log(`Common (${common.length}): ${common.join(", ")}`);
console.log(`Only in A (${inAOnly.length}): ${inAOnly.join(", ")}`);
console.log(`Only in B (${inBOnly.length}): ${inBOnly.join(", ")}`);
console.log(`All students (${all.length}): ${all.join(", ")}`);
console.log("#################################################")

///////////////////////////////////////////////////////////////////////////////
// project.
let tasks = []
let doneTasks = []

function addTask (task) {
    if (task.trim().length == 0) {console.log("task can't be empty")}
    else if (tasks.includes(task.trim())) {console.log("task already exists")}
    else {
        tasks.push(task.trim())
        console.log(`added: ${task.trim()}`)
    }
}

function removeTask (index) {
    if (tasks.length < index || index <= 0) {console.log("invalid task number")}
    else {
        let item = tasks.splice(index - 1, 1)
        console.log(`removed: ${item}`)
    }
}

function completeTask (index) {
    if (tasks.length < index || index <= 0) {console.log("invalid task number")}    
    else {
        console.log(`completed: ${tasks[index -1]}`)
        doneTasks.push(tasks.splice(index -1, 1).join())
    }
}

function showTasks () {
    console.log(`--- To Do (${tasks.length}) ---`)
    for (let i = 1; i <= tasks.length; i++) {
        console.log(`${i}. ${tasks[i-1]}`)
    }
    console.log(`--- Done (${doneTasks.length}) ---`)
    for (let i = 1; i <= doneTasks.length; i++) {
        console.log(`${i}. ${doneTasks[i-1]}`)
    }
}

function clearDone () {
    console.log(`cleared ${doneTasks.length} done tasks`)
    doneTasks = []
}

addTask("Buy milk");
addTask("Study JS");
addTask("Go to gym");
addTask("Study JS");    // Task already exists
addTask(" ");           // Task can't be empty
completeTask(1);        // Completed: Buy milk
removeTask(10);         // Invalid task number
showTasks();
clearDone();
showTasks();
