import { useState } from "react";

interface Props {
  onSave: (username: string) => void;
}

export function UsernameScreen({ onSave }: Props) {
  const [value, setValue] = useState("");

  function handleSubmit() {
    if (!value.trim()) return;

    const normalized = value.trim().toLowerCase();
    localStorage.setItem("username", normalized);
    onSave(normalized);
  }

  return (
    <div className="username-screen">
      <h2>Welcome to CodeLeap network!</h2>

      <input
        type="text"
        placeholder="Please enter your username"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <button onClick={handleSubmit}>ENTER</button>
    </div>
  );
}
