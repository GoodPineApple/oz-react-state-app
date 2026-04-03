import { useState } from "react";

function Toggle() {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div>
      <button onClick={handleToggle}>{isOn ? "켜짐" : "꺼짐"}</button>
      <p>현재 상태: {isOn ? "켜짐" : "꺼짐"}</p>
    </div>
  );
}

export default Toggle;
