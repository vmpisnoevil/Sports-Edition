const simulatorState = {
    homeScore: 0,
    awayScore: 0,
    homePossession: 45,
    awayPossession: 55,
    homeShots: 6,
    awayShots: 8,
    homePasses: 342,
    awayPasses: 398,
    minutes: 0,
    seconds: 0,
    period: 1,
    isRunning: false,
    timerInterval: null
};

function updateSimulatorDisplay() {
    document.getElementById('homeScore').textContent = simulatorState.homeScore;
    document.getElementById('awayScore').textContent = simulatorState.awayScore;
    document.getElementById('homePossession').textContent = simulatorState.homePossession;
    document.getElementById('awayPossession').textContent = simulatorState.awayPossession;
    document.getElementById('homeShots').textContent = simulatorState.homeShots;
    document.getElementById('awayShots').textContent = simulatorState.awayShots;
    document.getElementById('homePasses').textContent = simulatorState.homePasses;
    document.getElementById('awayPasses').textContent = simulatorState.awayPasses;

    const formattedSeconds = String(simulatorState.seconds).padStart(2, '0');
    const displayMinutes = simulatorState.minutes + (simulatorState.period - 1) * 45;
    document.getElementById('matchTime').textContent = `${displayMinutes}:${formattedSeconds}`;
    
    if (simulatorState.period === 1) {
        document.getElementById('matchPeriod').textContent = 'FIRST HALF';
    } else if (simulatorState.period === 2) {
        document.getElementById('matchPeriod').textContent = 'SECOND HALF';
    } else {
        document.getElementById('matchPeriod').textContent = 'FULL TIME';
    }
}

function getRandomEvent() {
    const events = [1, 2, 3, 4, 5, 6, 7];
    return events[Math.floor(Math.random() * events.length)];
}

function simulateMatchEvent() {
    if (!simulatorState.isRunning) return;

    const event = getRandomEvent();
    const possession = Math.random();

    switch(event) {
        case 1:
            if (possession < 0.45) {
                simulatorState.homeScore += 1;
                simulatorState.homeShots += 1;
            } else {
                simulatorState.awayScore += 1;
                simulatorState.awayShots += 1;
            }
            break;
        case 2:
            if (possession < 0.45) {
                simulatorState.homeShots += 1;
                simulatorState.homePasses += Math.floor(Math.random() * 15);
            } else {
                simulatorState.awayShots += 1;
                simulatorState.awayPasses += Math.floor(Math.random() * 15);
            }
            break;
        case 3:
            if (possession < 0.45) {
                simulatorState.homePasses += Math.floor(Math.random() * 10);
            } else {
                simulatorState.awayPasses += Math.floor(Math.random() * 10);
            }
            break;
        case 4:
            if (simulatorState.homePossession > 30) {
                simulatorState.homePossession -= 2;
                simulatorState.awayPossession += 2;
            }
            break;
        case 5:
            if (simulatorState.awayPossession > 30) {
                simulatorState.awayPossession -= 2;
                simulatorState.homePossession += 2;
            }
            break;
        case 6:
            if (possession < 0.45) {
                simulatorState.homeShots += 1;
            } else {
                simulatorState.awayShots += 1;
            }
            break;
        case 7:
            if (possession < 0.45) {
                simulatorState.homePasses += Math.floor(Math.random() * 8);
            } else {
                simulatorState.awayPasses += Math.floor(Math.random() * 8);
            }
            break;
    }

    updateSimulatorDisplay();
}

function advanceMatchTime() {
    if (!simulatorState.isRunning) return;

    simulatorState.seconds++;

    if (simulatorState.seconds >= 60) {
        simulatorState.seconds = 0;
        simulatorState.minutes++;

        if (simulatorState.minutes >= 45) {
            simulatorState.minutes = 0;
            simulatorState.period++;

            if (simulatorState.period > 2) {
                endMatch();
                return;
            }
        }
    }

    if (simulatorState.seconds % 5 === 0) {
        simulateMatchEvent();
    }

    updateSimulatorDisplay();
}

function startSimulator() {
    if (simulatorState.isRunning) return;

    simulatorState.isRunning = true;
    document.getElementById('simStartBtn').textContent = 'PAUSE';
    
    simulatorState.timerInterval = setInterval(advanceMatchTime, 500);
}

function pauseSimulator() {
    simulatorState.isRunning = false;
    clearInterval(simulatorState.timerInterval);
    document.getElementById('simStartBtn').textContent = 'RESUME';
}

function toggleSimulator() {
    if (simulatorState.isRunning) {
        pauseSimulator();
    } else {
        startSimulator();
    }
}

function resetSimulator() {
    simulatorState.isRunning = false;
    clearInterval(simulatorState.timerInterval);
    
    simulatorState.homeScore = 0;
    simulatorState.awayScore = 0;
    simulatorState.homePossession = 45;
    simulatorState.awayPossession = 55;
    simulatorState.homeShots = 6;
    simulatorState.awayShots = 8;
    simulatorState.homePasses = 342;
    simulatorState.awayPasses = 398;
    simulatorState.minutes = 0;
    simulatorState.seconds = 0;
    simulatorState.period = 1;

    document.getElementById('simStartBtn').textContent = 'START MATCH';
    updateSimulatorDisplay();
}

function endMatch() {
    simulatorState.isRunning = false;
    clearInterval(simulatorState.timerInterval);
    
    let result = '';
    if (simulatorState.homeScore > simulatorState.awayScore) {
        result = 'HOME TEAM WINS';
    } else if (simulatorState.awayScore > simulatorState.homeScore) {
        result = 'AWAY TEAM WINS';
    } else {
        result = 'MATCH DRAW';
    }
    
    document.getElementById('matchPeriod').textContent = result;
}

function setupSimulatorEvents() {
    document.getElementById('simStartBtn').addEventListener('click', toggleSimulator);
    document.getElementById('simResetBtn').addEventListener('click', resetSimulator);
}

function setupTickerAnimation() {
    const tickerContent = document.getElementById('tickerContent');
    const scrollWidth = tickerContent.scrollWidth;
    const containerWidth = tickerContent.parentElement.offsetWidth;
    
    if (scrollWidth > containerWidth) {
        tickerContent.style.animation = 'ticker-scroll 15s linear infinite';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setupSimulatorEvents();
    updateSimulatorDisplay();
    setupTickerAnimation();
});

window.addEventListener('resize', setupTickerAnimation);
