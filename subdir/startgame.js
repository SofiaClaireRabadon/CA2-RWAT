function startGame() {
    card1 = null;
    card2 = null;
    lockBoard = false;
    clicks = 0;

    gridcontainer.innerHTML = ShapeCard.getUniqueRandomCardsAsHTML(6, true);
    
    document.querySelectorAll('shape-card').forEach(sc =>sc.addEventListener('click', () => {
        if(lockBoard) return;
        if(sc.isFaceUp()) return;
        if(sc === card1) return;
        
    clicks++; // counting the clicks every time, a card is clicked to match two same cards

    // To make the cards flippable
    sc.flip();

    // Checks if the first card is being clicked first then the second card to be clicked follows after
        if(!card1) {
            card1 = sc;
            return;
        } else {
            card2 = sc;
            lockBoard = true;
            sameCards();
        }
    }));
}

export { startGame };