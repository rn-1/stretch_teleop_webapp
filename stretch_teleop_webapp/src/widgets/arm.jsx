import React, { useState, useCallback } from "react";
import "./arm.css";

const Arm = ({ onCommand }) => {
  const [activeButton, setActiveButton] = useState(null);

  const handleMouseDown = useCallback(
    (direction) => {
      setActiveButton(direction);
      sendCommand(direction, true);
    },
    []
  );

  const handleMouseUp = useCallback(() => {
    sendCommand(activeButton, false);
    setActiveButton(null);
  }, [activeButton]);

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

    const armSpeed = 0.5; // m/s

    if (isPressed && direction === "extend") {
      velocityCmd.arm = armSpeed;
    } else if (isPressed && direction === "retract") {
      velocityCmd.arm = -armSpeed;
    }

    onCommand({
      type: "velocity",
      data: velocityCmd,
    });
  };

  return (
    <div className="arm-container">
      <h3>Arm Control</h3>
      <div className="arm-controls">
        <button
          className={`arm-button extend ${activeButton === "extend" ? "active" : ""}`}
          onMouseDown={() => handleMouseDown("extend")}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          Extend
        </button>
        <button
          className={`arm-button retract ${activeButton === "retract" ? "active" : ""}`}
          onMouseDown={() => handleMouseDown("retract")}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          Retract
        </button>
      </div>
    </div>
  );
};

export default Arm;