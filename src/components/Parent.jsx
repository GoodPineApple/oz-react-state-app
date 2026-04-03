import { useState } from "react";
import Child from "./Child";

function Parent() {
  const [message, setMessage] = useState("초기 상태");
  return (
    <div>
      <p>부모 상태: {message}</p>
      <Child onUpdate={() => setMessage("자식에서 변경됨!")} />
    </div>
  );
}

export default Parent;
