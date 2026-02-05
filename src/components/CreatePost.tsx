import { useState } from "react";
import { api } from "../services/api";

interface Props {
  username: string;
  onPostCreated: () => void;
}

export function CreatePost({ username, onPostCreated }: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function handleCreatePost() {
    if (!title || !content) return;

    await api.post("/", {
      username: username.trim().toLowerCase(),
      title,
      content,
    });

    setTitle("");
    setContent("");
    onPostCreated();
  }

  return (
    <div className="create-post">
      <h3>What’s on your mind?</h3>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={handleCreatePost}>Create</button>
    </div>
  );
}
