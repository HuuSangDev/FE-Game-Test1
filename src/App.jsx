import React, { useState, useEffect, useRef, useCallback } from "react";
import Timer from "./components/Timer";
import Node from "./components/Node";

import "./App.css";

function App() {
  const [nodes, setNodes] = useState([]);
  const [pointsInput, setPointsInput] = useState(5);
  const [isPlaying, setIsPlaying] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [nextNumber, setNextNumber] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [gameStatus, setGameStatus] = useState("LET'S PLAY");
  const nextNumberRef = useRef(1);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    nextNumberRef.current = nextNumber;
  }, [nextNumber]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const handleStartRestart = () => {
    const newNodes = [];
    for (let i = 1; i <= pointsInput; i++) {
      newNodes.push({
        id: i,
        x: Math.random() * 90 + 5,
        y: Math.random() * 90 + 5,
        status: "active",
      });
    }
    setNodes(newNodes);
    setNextNumber(1);
    setIsPlaying(true);
    setResetTrigger((prev) => prev + 1);
    setGameStatus("LET'S PLAY");
  };

  // --- SỬA LẠI HÀM NÀY ---
  const handleRemoveNode = useCallback((id) => {
    // 1. Xoá node khỏi màn hình
    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === id ? { ...node, status: "removed" } : node,
      ),
    );

    if (isPlayingRef.current && nextNumberRef.current === id + 1) {
      setIsPlaying(false);
      setGameStatus("GAME OVER!");
      setIsAutoPlaying(false);
    }
  }, []);

  const handleClickNode = useCallback(
    (clickedId) => {
      if (!isPlaying) return;
      if (clickedId === nextNumber) {
        setNodes((prevNodes) =>
          prevNodes.map((node) =>
            node.id === clickedId ? { ...node, status: "fading" } : node,
          ),
        );
        setNextNumber((prev) => prev + 1);
        if (clickedId === pointsInput) {
          setIsPlaying(false);
          setGameStatus("ALL CLEARED!");
          setIsAutoPlaying(false);
        }
      } else {
        setIsPlaying(false);
        setGameStatus("GAME OVER!");
        setIsAutoPlaying(false);
      }
    },
    [isPlaying, nextNumber, pointsInput],
  );

  useEffect(() => {
    let autoTimer;

    if (isAutoPlaying && isPlaying) {
      autoTimer = setTimeout(() => {
        handleClickNode(nextNumber);
      }, 1000);
    }

    return () => clearTimeout(autoTimer);
  }, [isAutoPlaying, isPlaying, nextNumber, handleClickNode]);

  const handleBoardClick = (e) => {
    const nodeElement = e.target.closest(".node");
    if (nodeElement) {
      const id = parseInt(nodeElement.getAttribute("data-id"), 10);
      handleClickNode(Number(id));
    }
  };

  const getHeaderColor = () => {
    if (gameStatus === "ALL CLEARED!") return "green";
    if (gameStatus === "GAME OVER!") return "red";
    return "black";
  };

  return (
    <div className="app-container">
      <h2 style={{ color: getHeaderColor() }}>{gameStatus}</h2>
      <div className="controls">
        <div className="control-row">
          <label>Points:</label>
          <input
            type="number"
            value={pointsInput}
            onChange={(e) => setPointsInput(Number(e.target.value))}
            disabled={isPlaying && gameStatus === "LET'S PLAY"}
          />
        </div>
        <div className="control-row">
          <label> Time:</label>
          <Timer isPlaying={isPlaying} resetTrigger={resetTrigger} />
        </div>
      </div>

      <div className="buttons">
        <button onClick={handleStartRestart}>
          {gameStatus === "LET'S PLAY" && !isPlaying && nodes.length === 0
            ? "START"
            : "RESTART"}
        </button>

        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          disabled={!isPlaying || gameStatus !== "LET'S PLAY"}
        >
          Auto Play {isAutoPlaying ? "ON" : "OFF"}
        </button>
      </div>
      <div className="game-board" onClick={handleBoardClick}>
        {nodes.map((node) => (
          <Node
            key={`${resetTrigger}-${node.id}`}
            {...node}
            onComplete={handleRemoveNode}
            isPlaying={isPlaying} // Thêm dòng này để Node biết game đang chạy hay dừng
          />
        ))}
      </div>
      <div className="footer">
        Next:{gameStatus === "ALL CLEARED!" ? "" : nextNumber}
      </div>
    </div>
  );
}

export default App;
