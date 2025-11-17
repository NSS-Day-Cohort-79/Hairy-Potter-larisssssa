
let potteryKey = 1;

export const makePottery = (pieceShape, pieceWeight, pieceHeight) => {
    let piece = {
        shape: pieceShape,
        weight: pieceWeight,
        height: pieceHeight,
        id: potteryKey
    }
    potteryKey++

    return piece
}