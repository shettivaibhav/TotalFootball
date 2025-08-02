import React, { useState } from "react";
import { useDrag, useDrop } from "react-dnd"; // Import necessary hooks for drag-and-drop

const initialPositions = {
  red: Array.from({ length: 11 }, (_, i) => ({
    id: `red-${i}`,
    x: 100 + i * 40, // Starting X for Red Team
    y: 150 + (i % 2) * 50, // Starting Y for Red Team
  })),
  blue: Array.from({ length: 11 }, (_, i) => ({
    id: `blue-${i}`,
    x: 400 + i * 40, // Starting X for Blue Team
    y: 150 + (i % 2) * 50, // Starting Y for Blue Team
  })),
  ball: { id: "ball", x: 300, y: 250 },
};

const Playboard = () => {
  const [positions, setPositions] = useState(initialPositions);

  // Drag functionality using useDrag hook
  const usePlayerDrag = (id, type) => {
    const [, drag] = useDrag({
      type,
      item: { id, type },
    });
    return drag;
  };

  // Drop functionality using useDrop hook
  const [, drop] = useDrop({
    accept: ["red", "blue", "ball"], // Specify which types of items can be dropped
    drop: (item, monitor) => {
      const delta = monitor.getDifferenceFromInitialOffset();
      const newX = item.type === "ball" ? item.x + delta.x : item.x;
      const newY = item.type === "ball" ? item.y + delta.y : item.y;
      setPositions((prev) => {
        if (item.type === "ball") {
          return { ...prev, ball: { id: item.id, x: newX, y: newY } };
        } else {
          return {
            ...prev,
            [item.type]: prev[item.type].map((player) =>
              player.id === item.id
                ? { ...player, x: newX, y: newY }
                : player
            ),
          };
        }
      });
    },
  });

  const resetPositions = () => {
    setPositions(initialPositions);
  };

  return (
    <div className="flex flex-col items-center mt-5">
      <div
        className="relative w-[800px] h-[500px] bg-green-700 bg-[url('https://upload.wikimedia.org/wikipedia/commons/9/94/Football_pitch.png')] bg-cover border-4 border-white rounded-lg"
        ref={drop} // Make this container the drop target
      >
        {/* Red Team */}
        {positions.red.map((player) => (
          <div
            key={player.id}
            className="absolute w-8 h-8 bg-red-500 rounded-full cursor-grab"
            ref={usePlayerDrag(player.id, "red")}
            style={{ left: player.x, top: player.y }}
          />
        ))}

        {/* Blue Team */}
        {positions.blue.map((player) => (
          <div
            key={player.id}
            className="absolute w-8 h-8 bg-blue-500 rounded-full cursor-grab"
            ref={usePlayerDrag(player.id, "blue")}
            style={{ left: player.x, top: player.y }}
          />
        ))}

        {/* Ball */}
        <div
          className="absolute w-6 h-6 bg-black rounded-full cursor-grab"
          ref={usePlayerDrag(positions.ball.id, "ball")}
          style={{ left: positions.ball.x, top: positions.ball.y }}
        />
      </div>
      <button
        className="mt-4 px-4 py-2 text-white bg-gray-800 rounded-lg hover:bg-gray-600 transition-all"
        onClick={resetPositions}
      >
        Reset
      </button>
    </div>
  );
};

export default Playboard;
