import { endGame } from "./endgame.js";

test('endGame updates the UI when all cards are facing up', async () => {
    document.body.innerHTML = `
    <card-shape-game size="3x4">
            <div class="card-grid">
                <shape-card></shape-card>
                <shape-card></shape-card>
            </div>
            <div class="end-game-screen">
                <dialog open id="memoriaDialog">
                    <h1>End of Memoria Game</h1>
                    <p class="message"></p>
                    <div class="end-game-buttons">
                        <button type="button" class="play-again-button">Play Again</button>
                        <button class="average-clicks-button">Show Average Clicks</button>
                    </div>
                    <p class="average-clicks-display"></p>
                </dialog>
            </div>
    </card-shape-game>
    `;

    global.gridcontainer = document.querySelector('.card-grid');
    global.clicks = 23;
    global.db = {};
    global.collection = () => 'gameResultsRef';
    global.serverTimestamp = () => 'mock-time';
    global.addDoc = async () => ({id: 'test-doc-01'});

    const cards = document.querySelectorAll('shape-card');
    cards.forEach(card => {
        card.isFaceUp = () => true;
    });

    await endGame();

    expect(document.querySelector('.message').textContent).toBe('You completed the game in 23 clicks!');
    expect(global.gridcontainer.classList.contains('is-hidden')).toBe(true);
    expect(document.querySelector('.end-game-screen').classList.contains('is-hidden')).toBe(false);
});