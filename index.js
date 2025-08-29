const quotes = [
    "Dream big, start small, act now.",
    "Do it with passion or not at all.",
    "Work hard in silence, let success speak.",
    "Stay focused, stay humble.",
    "Discipline beats motivation.",
    "Fall seven times, stand up eight.",
    "Great things never come from comfort zones.",
    "Don’t stop until you’re proud.",
    "Turn your pain into power.",
    "Every day is a fresh start.",
    "Small steps lead to big changes.",
    "Your only limit is your mind.",
    "Success is a series of small wins.",
    "Push yourself, no one else will.",
    "Dream it. Do it.",
    "Consistency creates confidence.",
    "Prove them wrong.",
    "Hustle in silence, shine in public.",
    "Stay hungry, stay foolish.",
    "Your vibe attracts your tribe.",
    "Don’t wish for it, work for it.",
    "Be the energy you want to attract.",
    "Failure is not opposite of success, it’s part of it.",
    "Focus on progress, not perfection.",
    "Make it happen."

]
const usedIndexes = new Set()
const quoteElement = document.getElementById("quote")

function generateQuote() {
    if (usedIndexes.size >= quotes.length) {
        usedIndexes.clear()
    }
    
    while (true) {
        const randomIdx = Math.floor(Math.random() * quotes.length)
        if (usedIndexes.has(randomIdx)) continue
        const quote = quotes[randomIdx]
        quoteElement.innerHTML = quote
        usedIndexes.add(randomIdx)
        break
    }
}