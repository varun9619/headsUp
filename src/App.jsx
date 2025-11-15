import { useState, useEffect } from "react";

// Word lists based on difficulty
const WORDS = {
  easy: ["blink", "pizza", "hammer", "sneeze", "spin", "slap", "shout", "guitar", "socks","Train", "Cycle", "Pillow", "Lemon", "Dream", ],
  medium: ["Golf", "Airplane", "Dancing", "Cooking", "balloon", "hungry", "coffee", "Marry", "Rock star", "Grass", "Tree", "Sun", "Cloud", "Dinosaur"],
  hard: ["President", "Astronaut", "Parliament", "Microscope", "Electrician", "Measure", "Direction", "spider"],
};

export default function App() {
  const [difficulty, setDifficulty] = useState(null); // easy | medium | hard
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  // Start game after difficulty is selected
  const startGame = () => {
    setStarted(true);
    setTimeLeft(180);
    const list = WORDS[difficulty];
    const randomIndex = Math.floor(Math.random() * list.length);
    setCurrentWordIndex(randomIndex);
  };

  // Go back to home (difficulty selection)
  const goHome = () => {
    setDifficulty(null);
    setStarted(false);
    setTimeLeft(180);
    setCurrentWordIndex(0);
  };

  // Timer logic
  useEffect(() => {
    if (!started || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [started, timeLeft]);

  const nextWord = () => {
    const list = WORDS[difficulty];
    const randomIndex = Math.floor(Math.random() * list.length);
    setCurrentWordIndex(randomIndex);
    setTimeLeft(180); // Reset timer to 3 minutes
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div style={styles.container}>
      <div style={styles.centerBox}>
        <h1>Heads Up!</h1>

        {/* SCREEN 1 → Select difficulty */}
        {!difficulty && (
          <>
            <h2>Select Difficulty</h2>
            <button style={styles.button} onClick={() => setDifficulty("easy")}>
              Easy
            </button>
            <button style={styles.button} onClick={() => setDifficulty("medium")}>
              Medium
            </button>
            <button style={styles.button} onClick={() => setDifficulty("hard")}>
              Hard
            </button>
          </>
        )}

        {/* SCREEN 2 → Start button after choosing difficulty */}
        {difficulty && !started && (
          <>
            <h2>Difficulty: {difficulty.toUpperCase()}</h2>
            <button style={styles.button} onClick={startGame}>
              Start Game
            </button>
          </>
        )}

        {/* SCREEN 3 → Game screen */}
        {started && timeLeft > 0 && (
          <>
            <button style={styles.homeButton} onClick={goHome}>
              🏠 Home
            </button>

            <div style={styles.timer}>{formatTime(timeLeft)}</div>

            <div style={styles.wordBox}>
              {WORDS[difficulty][currentWordIndex]}
            </div>

            <button style={styles.button} onClick={nextWord}>
              Next Word
            </button>
          </>
        )}

        {/* Time's up */}
        {started && timeLeft <= 0 && (
          <>
            <h2>⏱️ Time's Up!</h2>
            <button style={styles.button} onClick={goHome}>
              Go Home
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    width: "100%",
    margin: 0,
    padding: 0,
    position: "relative",
  },
  centerBox: {
    fontFamily: "Arial",
    textAlign: "center",
    padding: "40px",
  },
  button: {
    fontSize: "20px",
    padding: "12px 24px",
    margin: "10px",
    cursor: "pointer",
  },
  homeButton: {
    fontSize: "16px",
    padding: "8px 16px",
    margin: "10px",
    cursor: "pointer",
    position: "absolute",
    top: "20px",
    left: "20px",
    backgroundColor: "#f0f0f0",
    border: "2px solid #333",
    borderRadius: "5px",
  },
  timer: {
    fontSize: "48px",
    fontWeight: "bold",
    marginBottom: "20px",
  },
  wordBox: {
    fontSize: "36px",
    fontWeight: "bold",
    margin: "30px 0",
    padding: "40px",
    border: "3px solid black",
    borderRadius: "10px",
  },
};
