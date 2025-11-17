// Imports go first
import { firePottery } from "./Kiln.js"
import { toSellOrNotToSell } from "./PotteryCatalog.js"
import { potteryList } from "./PotteryList.js"
import { makePottery } from "./PotteryWheel.js"



// Make 5 pieces of pottery at the wheel
let mug = makePottery("Mug", 2, 5)
let plate = makePottery("Plate", 3, 1)
let bowl = makePottery("Bowl", 6, 3)
let vase = makePottery("Vase", 30, 12)
let frame = makePottery("Frame", 4, 8)

// console.log(mug)
// console.log(plate)
// console.log(bowl)
// console.log(vase)
// console.log(frame)

// Fire each piece of pottery in the kiln
mug = firePottery(mug, 1000)
plate = firePottery(plate, 2000)
bowl = firePottery(bowl, 2300)
vase = firePottery(vase, 2100)
frame = firePottery(frame, 4000)

// console.log(mug)
// console.log(plate)
// console.log(bowl)
// console.log(vase)
// console.log(frame)

// Determine which ones should be sold, and their price
mug = toSellOrNotToSell(mug)
plate = toSellOrNotToSell(plate)
bowl = toSellOrNotToSell(bowl)
vase = toSellOrNotToSell(vase)
frame = toSellOrNotToSell(frame)

// console.log(mug)
// console.log(plate)
// console.log(bowl)
// console.log(vase)
// console.log(frame)

// Invoke the component function that renders the HTML list

const potteryHTML = potteryList();

export const renderPotteryListToDOM = (potteryHTML) => {
    const potteryList = document.getElementById("potteryList");

    if (potteryList) {
        potteryList.innerHTML = potteryHTML;
    } else {
        console.error('Could not find element with class name "potteryList"');
    }
}

renderPotteryListToDOM(potteryHTML);