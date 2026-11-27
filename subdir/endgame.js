async function endGame() {
    const message = document.querySelector('.message');
    const endScreen = document.querySelector('.end-game-screen');
    const averageButton = document.querySelector('.average-clicks-button');
    const averageDisplay = document.querySelector('.average-clicks-display');

    const cards = document.querySelectorAll('shape-card');
    const allVisible = Array.from(cards).every(card => card.isFaceUp());
    
    if(allVisible && message) {
        message.textContent = `You completed the game in ${clicks} clicks!`;
        if (gridcontainer) gridcontainer.classList.add('is-hidden');
        if (endScreen) endScreen.classList.remove('is-hidden');

        try {
            const docRef = await addDoc(collection(db, "gameResults"), {
                clicks: clicks,
                timestamp: serverTimestamp()
            });
            console.log("Document written with ID: ", docRef.id);
        } catch (e) {
            console.error("Error adding document: ", e);
        
        }
    }
}

export { endGame };