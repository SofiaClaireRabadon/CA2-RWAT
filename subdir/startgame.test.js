import { startGame } from "./startgame.js";

test('startGame creation and operation', () => {
    document.body.innerHTML = `<div class="card-grid"></div>`;
    global.gridcontainer = document.querySelector('.card-grid');
    global.card1 = null;
    global.card2 = null;
    global.lockBoard = false;
    global.clicks = 0;
    global.ShapeCard = {
        getUniqueRandomCardsAsHTML: () => `<shape-card></shape-card><shape-card></shape-card>`
    };
    global.sameCards = () => {};

    startGame();

    expect(global.card1).toBeNull();
    expect(global.card2).toBeNull();
    expect(global.lockBoard).toBe(false);
    expect(global.clicks).toBe(0);

    const cards = document.querySelectorAll('shape-card');
    expect(cards.length).toBe(2);

    cards[0].isFaceUp = () => false;
    cards[0].flip = () => {};
    cards[0].click();

    expect(global.clicks).toBe(1);
    expect(global.card1).toBe(cards[0]);
});