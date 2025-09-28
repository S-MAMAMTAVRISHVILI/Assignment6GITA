// Task1
// 1 sync
// 5 sync
// 4 async micro
// 3 async macro
// 2 async macro large schedule time

// Task2
// 1 sync
// 5 sync
// 3 async micro 
// 2 async macro
// 4 async macro from micro

// function sleep(time) {
//     return new Promise(res => setTimeout(res, time))
// }

// console.log("Start")
// await sleep(1000)
// console.log("End")


// async function matchNumbers(num) {
//     if(num < 1 || num > 20) {
//         console.log("Invalid Input")
//         return
//     }
//     let randomNum = -1
//     while(randomNum !== num) {
//         await sleep(1000)
//         randomNum = Math.floor(Math.random() * 20) + 1
//         console.log(randomNum)
//         if(randomNum === num) {
//             console.log("Match Found")
//             return
//         }
//     }
// }

// matchNumbers(7)

// async function logToZero(num, time) {
//     let isNegative = num < 0
//     while(num !== 0) {
//         await sleep(time)
//         console.log(num)
//         if(isNegative) {
//             num++
//         } else {
//             num--
//         }
//     }
//     console.log("Zero Reached")
// }

// logToZero(0, 1000)