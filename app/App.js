import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { GameEngine } from "react-native-game-engine";
import GameLoop, { resetGameSpeed } from "./Components/GameLogic";
import Snake from "./Components/Snake";
import Food from "./Components/Food";

export default function App() {
  const engine = useRef(null);

  const setupWorld = () => ({
    snake: {
      body: [{ x: 5, y: 5 }],
      direction: "RIGHT",
      renderer: Snake,
    },
    food: {
      position: { x: 10, y: 10 },
      renderer: Food,
    },
    score: { value: 0 },
  });

  const [entities, setEntities] = useState(setupWorld());
  const [running, setRunning] = useState(true);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [paused, setPaused] = useState(false);

  const changeDirection = (newDir) => {
    const current = entities.snake.direction;

    if (
      (newDir === "LEFT" && current !== "RIGHT") ||
      (newDir === "RIGHT" && current !== "LEFT") ||
      (newDir === "UP" && current !== "DOWN") ||
      (newDir === "DOWN" && current !== "UP")
    ) {
      entities.snake.direction = newDir;
    }
  };

  const restartGame = () => {
    resetGameSpeed();
    const newWorld = setupWorld();
    setScore(0);
    setEntities(newWorld);
    engine.current.swap(newWorld);
    setRunning(true);
    setPaused(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* Score Section */}
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreLabel}>SCORE</Text>
        <Text style={styles.scoreValue}>{score}</Text>
        <Text style={styles.highScore}>HIGH SCORE: {highScore}</Text>
      </View>

      {/* Pause Button */}
      <TouchableOpacity
        style={styles.pauseBtn}
        onPress={() => setPaused(!paused)}
      >
        <Text style={{ color: "white" }}>
          {paused ? "Resume" : "Pause"}
        </Text>
      </TouchableOpacity>

      {/* Game Engine */}
      <GameEngine
        ref={engine}
        systems={[
          (entities, args) => {
            const updated = GameLoop(entities, args);
            setScore(updated.score.value);

            if (updated.score.value > highScore) {
              setHighScore(updated.score.value);
            }

            return updated;
          },
        ]}
        entities={entities}
        running={running && !paused}
        onEvent={(e) => {
          if (e.type === "game-over") setRunning(false);
        }}
        style={styles.gameContainer}
      />

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          onPress={() => changeDirection("UP")}
          style={styles.controlBtn}
        >
          <Text style={styles.arrow}>▲</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity
            onPress={() => changeDirection("LEFT")}
            style={styles.controlBtn}
          >
            <Text style={styles.arrow}>◀</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => changeDirection("RIGHT")}
            style={styles.controlBtn}
          >
            <Text style={styles.arrow}>▶</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => changeDirection("DOWN")}
          style={styles.controlBtn}
        >
          <Text style={styles.arrow}>▼</Text>
        </TouchableOpacity>
      </View>

      {/* Game Over Modal */}
      {!running && (
        <View style={styles.gameOverContainer}>
          <Text style={styles.gameOverText}>GAME OVER</Text>
          <Text style={styles.finalScore}>Final Score: {score}</Text>

          <TouchableOpacity style={styles.restart} onPress={restartGame}>
            <Text style={styles.restartText}>PLAY AGAIN</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0d0d",
    alignItems: "center",
  },

  scoreContainer: {
    marginTop: 50,
    alignItems: "center",
  },

  scoreLabel: {
    color: "#888",
    fontSize: 14,
    letterSpacing: 2,
  },

  scoreValue: {
    color: "#00FFAA",
    fontSize: 40,
    fontWeight: "bold",
    textShadowColor: "#00FFAA",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },

  highScore: {
    color: "#FFD700",
    marginTop: 5,
  },

  gameContainer: {
    flex: 1,
    width: "100%",
  },

  controls: {
    alignItems: "center",
    marginBottom: 25,
  },

  controlBtn: {
    backgroundColor: "#1a1a1a",
    padding: 18,
    margin: 6,
    borderRadius: 15,
  },

  arrow: {
    color: "#00FFAA",
    fontSize: 26,
  },

  pauseBtn: {
    position: "absolute",
    top: 50,
    right: 20,
    backgroundColor: "#222",
    padding: 10,
    borderRadius: 10,
  },

  gameOverContainer: {
    position: "absolute",
    top: "35%",
    backgroundColor: "#111",
    padding: 30,
    borderRadius: 20,
    alignItems: "center",
  },

  gameOverText: {
    color: "#FF3B3B",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },

  finalScore: {
    color: "#00FFAA",
    marginBottom: 20,
  },

  restart: {
    backgroundColor: "#00FFAA",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
  },

  restartText: {
    color: "#000",
    fontWeight: "bold",
  },
});
