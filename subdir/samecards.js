function sameCards(card1, card2) {

    // Gets the attributes from the shapecard.js such as the type and colour of the card
    const matchedCards = card1.getAttribute('type') === card2.getAttribute('type') && card1.getAttribute('colour') === card2.getAttribute('colour');

    // Checks to see if card1 and card2 matches and if its not the same, it faces back down
    if (matchedCards) {
        if (typeof lockBoard !== 'undefined') lockBoard = false;
        if (typeof endGame === 'function') endGame();
    } else if (typeof setTimeout === 'function') {
        setTimeout(() => {
            if (typeof card1.flip === 'function') card1.flip();
            if (typeof card2.flip === 'function') card2.flip();
            if (typeof lockBoard !== 'undefined') lockBoard = false;
        }, 1000);    
    } 
    return matchedCards;
}

export { sameCards };