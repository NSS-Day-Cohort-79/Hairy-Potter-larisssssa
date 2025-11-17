// Imports go first
import { firePottery } from "./Kiln.js"
import { makePottery } from "./PotteryWheel.js"



// Make 5 pieces of pottery at the wheel
let mug = makePottery("mug", 2, 5)
let plate = makePottery("plate", 2, 1)
let bowl = makePottery("bowl", 3, 3)
let vase = makePottery("vase", 5, 12)
let frame = makePottery("frame", 2, 8)


// console.log(mug)
// console.log(plate)
// console.log(bowl)
// console.log(vase)
// console.log(frame)

// Fire each piece of pottery in the kiln
let firedMug = firePottery(mug, 1000)
let firedPlate = firePottery(plate, 2000)
let firedBowl = firePottery(bowl, 2300)
let firedVase = firePottery(vase, 2100)
let firedFrame = firePottery(frame, 4000)

// console.log(firedMug)
// console.log(firedPlate)
// console.log(firedBowl)
// console.log(firedVase)
// console.log(firedFrame)


// Determine which ones should be sold, and their price


// Invoke the component function that renders the HTML list

