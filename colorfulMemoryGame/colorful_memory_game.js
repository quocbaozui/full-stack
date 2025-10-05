const color = ["red", "green", "blue", "orange", "purple", "pink", "red", "green", "blue", "orange", "purple", "pink"]
let cards = color.concat(color)
let selectedCards = [];
let score = 0;
let timer = 30
let gameInterval
let blockBoard

const gameContainer = document.getElementById("game-container")
const startBtn = document.getElementById("startbtn")
const scoreGame = document.getElementById("score")
const timerGame = document.getElementById("timer")
function generateCards() {
    for (const color of cards) {
        const card = document.createElement("div")
        // card.setAttribute("class", "haha")
        card.classList.add("card")
        card.dataset.color = color
        card.textContent = "?"
        gameContainer.appendChild(card)
    }
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]
    }

    return array
}

function handleClickCard(event) {
    if (blockBoard) return;
    const card = event.target;
    if (!card.classList.contains("card") || card.classList.contains("matched")) {
        return
    }

    card.textContent = card.dataset.color;
    card.style.background = card.dataset.color
    selectedCards.push(card)
    if (selectedCards.length === 2) {
        blockBoard = true
        setTimeout(checkMatched, 300)
    }

}

function checkMatched() {
    const [card1, card2] = selectedCards
    if (card1.dataset.color === card2.dataset.color) {
        card1.classList.add("matched")
        card2.classList.add("matched")
        score += 2
        scoreGame.textContent = `Score: ${score}`
    } else {
        card1.textContent = "?"
        card2.textContent = "?"
        card1.style.background = "#ddd"
        card2.style.background = "#ddd"
    }

    selectedCards = []
    blockBoard = false
}

function startGameTimer(timerLeft) {
    timerGame.textContent =`Time left: ${timerLeft}`

    gameInterval = setInterval(() => {
        timerLeft--
        timerGame.textContent =`Time left: ${timerLeft}`

        if (timerLeft === 0) {
            clearInterval(gameInterval)
            let timerLeft = 30
            alert("Game over")
            startBtn.disabled = false
        }
    }, 1000)
}

function startGame() {
    timer = 30
    startBtn.disabled = true
    score = 0
    scoreGame.textContent = `Score: ${score}`
    startGameTimer(timer)
    selectedCards = []
    gameContainer.innerHTML = ""
    shuffle(cards)
    generateCards()
    gameContainer.addEventListener("click", handleClickCard)
}

startBtn.addEventListener("click", startGame)




