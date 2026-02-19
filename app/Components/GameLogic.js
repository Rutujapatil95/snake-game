const GRID_SIZE = 20;

let accumulator = 0;
let snakeSpeed = 150;

export const resetGameSpeed = () => {
  accumulator = 0;
  snakeSpeed = 150;
};

export default function GameLoop(entities, { time, dispatch }) {
  accumulator += time.delta;

  if (accumulator > snakeSpeed) {
    accumulator = 0;

    let snake = entities.snake.body;
    let head = snake[0];
    let food = entities.food.position;
    let direction = entities.snake.direction;

    let newHead = { ...head };

    switch (direction) {
      case "UP":
        newHead.y -= 1;
        break;
      case "DOWN":
        newHead.y += 1;
        break;
      case "LEFT":
        newHead.x -= 1;
        break;
      case "RIGHT":
        newHead.x += 1;
        break;
    }

    snake.unshift(newHead);

    // Eat food
    if (newHead.x === food.x && newHead.y === food.y) {
      entities.score.value += 1;

      entities.food.position = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };

      if (snakeSpeed > 60) snakeSpeed -= 5;
    } else {
      snake.pop();
    }

    // Wall collision
    if (
      newHead.x < 0 ||
      newHead.y < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y >= GRID_SIZE
    ) {
      dispatch({ type: "game-over" });
    }

    // Self collision
    for (let i = 1; i < snake.length; i++) {
      if (newHead.x === snake[i].x && newHead.y === snake[i].y) {
        dispatch({ type: "game-over" });
      }
    }
  }

  return entities;
}
