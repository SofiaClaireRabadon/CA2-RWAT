// Student Number: C22712031 
// TU Code: TU856
import {ShapeCard} from './shapecard.js';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, serverTimestamp, QuerySnapshot } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDrWxKGdvFQ2LkB4Ip521GRO-8_BTmIWbY",
    authDomain: "memoriagame-d3984.firebaseapp.com",
    projectId: "memoriagame-d3984",
    storageBucket: "memoriagame-d3984.firebasestorage.app",
    messagingSenderId: "1012401951902",
    appId: "1:1012401951902:web:92cfd7427c19226ccdd78f",
    measurementId: "G-P6G9BD9X2H"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);


// gridcontainer selects the .card-grid element that holds the generated cards of 6 pairs (12 cards in total) which is placed inside the function startGame()
const gridcontainer = document.querySelector('.card-grid');
const endScreen = document.querySelector('.end-game-screen');
const playAgainButton = document.querySelector('.play-again-button');
const averageButton = document.querySelector('.average-clicks-button');
const averageDisplay = document.querySelector('.average-clicks-display');
const message = document.querySelector('.message');

let card1 = null;
let card2 = null;
let lockBoard = false;
let clicks = 0;
let flipTimeout = null;

// Hides the end screen before starting the memory game
if(endScreen) {
    endScreen.classList.add('is-hidden');
}

// Resets the screen, clears the click message, and restarts the game when Play Again is clicked
if (playAgainButton) {
    playAgainButton.addEventListener('click', () => {
        clearTimeout(flipTimeout);
        if(message) message.textContent = '';
        if(averageDisplay) averageDisplay.textContent = '';
        if(endScreen) endScreen.classList.add('is-hidden');
        if(gridcontainer) gridcontainer.classList.remove('is-hidden');
        startGame();
    });
}

if(averageButton) {
    averageButton.addEventListener('click', async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "gameResults"));
            let totalClicks = 0;

            querySnapshot.forEach((doc) => {
                totalClicks += doc.data().clicks;
            });

            if(querySnapshot.size > 0 && averageDisplay) {
                const average = totalClicks / querySnapshot.size;
                averageDisplay.textContent = `Average Clicks: ${average.toFixed(1)}`;
            } else if(averageDisplay) {
                averageDisplay.textContent = "No game results found.";
            }
        } catch (e) {
            console.error("Error getting documents: ", e);
        }

    });
}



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

startGame();


function sameCards() {

    // Gets the attributes from the shapecard.js such as the type and colour of the card
    const matchedCards = card1.getAttribute('type') === card2.getAttribute('type') && card1.getAttribute('colour') === card2.getAttribute('colour');

    // Checks to see if card1 and card2 matches and if its not the same, it faces back down
    if(matchedCards) {
        card1 = null;
        card2 = null;
        lockBoard = false;
        endGame();
    } else {
        flipTimeout = setTimeout(() => {
            card1.flip();
            card2.flip();
            card1 = null;
            card2 = null;
            lockBoard = false;
            flipTimeout = null;
        }, 1000);
    } 
}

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

