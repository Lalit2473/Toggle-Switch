import { useState } from "react";
import "./ToggleSwitch.css";

export const ToggleSwitch = () => {
  const [active, setActive] = useState(false);

  const handleToggleSwitch = () => {
    setActive(!active);
  };

  const stateClass = active ? "on" : "off";
  const toggleBGColor = { backgroundColor: active ? "#4caf50" : "" };

  return (
    <>
      <h1 style={{ color: "#000", textAlign: "center" }}>Toggle Switch</h1>
      <div
        className="toggle-switch"
        style={toggleBGColor}
        onClick={handleToggleSwitch}
        role="switch"
        aria-checked={active}
      >
        <div className={`switch ${stateClass}`}>
          <span className="switch-state">{stateClass}</span>
        </div>
      </div>
    </>
  );
};