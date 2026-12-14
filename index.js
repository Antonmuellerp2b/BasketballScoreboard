let homeScoreNumber = document.getElementById("homeScoreNumber")
let guestScoreNumber = document.getElementById("guestScoreNumber")
let countHome = 0;
let countGuest = 0;
homeScoreNumber.textContent = countHome
guestScoreNumber.textContent = countGuest

function increaseOneHome() {
    countHome++
    homeScoreNumber.textContent = countHome
}

function increaseTwoHome() {
    countHome += 2
    homeScoreNumber.textContent = countHome
}

function increaseThreeHome() {
    countHome += 3
    homeScoreNumber.textContent = countHome
}

function increaseOneGuest() {
    countGuest++
    guestScoreNumber.textContent = countGuest
}

function increaseTwoGuest() {
    countGuest += 2
    guestScoreNumber.textContent = countGuest
}

function increaseThreeGuest() {
    countGuest += 3
    guestScoreNumber.textContent = countGuest
}
