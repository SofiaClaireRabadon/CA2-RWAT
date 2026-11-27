import { sameCards } from "./samecards.js";

function createMockCard(type, colour) {
    return {
        getAttribute(attr) {
            if (attr == 'type') return type;
            if (attr == 'colour') return colour;
            return null;
        },
        flip() {}
    };
}

test('checking if when two cards match', () => {
    const cardA = createMockCard('circle', 'red');
    const cardB = createMockCard('circle', 'red');
    expect(sameCards(cardA, cardB)).toBe(true);
});

test('checking if when two cards do not match', () => {
    const cardA = createMockCard('circle', 'red');
    const cardB = createMockCard('square', 'red');
    expect(sameCards(cardA, cardB)).toBe(false);
});