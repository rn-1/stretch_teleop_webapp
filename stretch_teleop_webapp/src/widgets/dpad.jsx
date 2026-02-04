import React, { useState, useCallback } from "react";
import "./dpad.css";

const DPad = ({ onCommand }) => {
  const [activeButtons, setActiveButtons] = useState(new Set());

  const handleMouseDown = useCallback(
    (direction) => {
      setActiveButtons((prev) => new Set(prev).add(direction));
      sendCommand(direction, true);
    },
    []
  );

  const handleMouseUp = useCallback(
    (direction) => {
      setActiveButtons((prev) => {
        const next = new Set(prev);
        next.delete(direction);
        return next;
      });
      sendCommand(direction, false);
    },
    []
  );

  const sendCommand = (direction, isPressed) => {
    if (!onCommand) return;

    const velocityCmd = {
      base_translate: 0.0,
      base_rotate: 0.0,
      lift: 0.0,
      arm: 0.0,
      wrist_yaw: 0.0,
      wrist_pitch: 0.0,
      wrist_roll: 0.0,
      gripper: 0.0,
      head_pan: 0.0,
      head_tilt: 0.0,
    };

    const speed = 0.5; // m/s for translation, rad/s for rotation
    const rotSpeed = 1.0; // rad/s

    if (isPressed) {
      switch (direction) {
        case "forward":
          velocityCmd.base_translate = speed;
          break;
        case "backward":
          velocityCmd.base_translate = -speed;
          break;
        case "left":
          velocityCmd.base_rotate = rotSpeed;
          break;
        case "right":
          velocityCmd.base_rotate = -rotSpeed;
          break;
        default:
          break;
      }
    }

    onCommand({
      type: "velocity",
      data: velocityCmd,
    });
  };

  return (
    <div className="dpad-container">
      <h3>Movement Control</h3>
      <div className="dpad">
        <button
          className={`dpad-button up ${activeButtons.has("forward") ? "active" : ""}`}
          onMouseDown={() => handleMouseDown("forward")}
          onMouseUp={() => handleMouseUp("forward")}
          onMouseLeave={() => handleMouseUp("forward")}
        >
          ▲
        </button>
        <div className="dpad-middle">
          <button
            className={`dpad-button left ${activeButtons.has("left") ? "active" : ""}`}
            onMouseDown={() => handleMouseDown("left")}
            onMouseUp={() => handleMouseUp("left")}
            onMouseLeave={() => handleMouseUp("left")}
          >
            ◄
          </button>
          <button
            className={`dpad-button right ${activeButtons.has("right") ? "active" : ""}`}
            onMouseDown={() => handleMouseDown("right")}
            onMouseUp={() => handleMouseUp("right")}
            onMouseLeave={() => handleMouseUp("right")}
          >
            ►
          </button>
        </div>
        <button
          className={`dpad-button down ${activeButtons.has("backward") ? "active" : ""}`}
          onMouseDown={() => handleMouseDown("backward")}
          onMouseUp={() => handleMouseUp("backward")}
          onMouseLeave={() => handleMouseUp("backward")}
        >
          ▼
        </button>
      </div>
    </div>
  );
};

export default DPad;