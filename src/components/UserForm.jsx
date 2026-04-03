import { useState } from "react";

function UserForm() {
  const [name, setName] = useState("");
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>입력한 이름: {name}</p>
    </div>
  );
}

export default UserForm;
