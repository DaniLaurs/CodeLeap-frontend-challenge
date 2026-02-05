import { useState } from "react";
import { api } from "../services/api";

interface Post {
  id: number;
  username: string;
  title: string;
  content: string;
  created_datetime: string;
}

interface Props {
  post: Post;
  currentUser: string;
  onDelete: () => void;
  onEdit: () => void;
}

export function PostCard({ post, currentUser, onDelete, onEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);

  const isOwner =
    post.username.trim().toLowerCase() ===
    currentUser.trim().toLowerCase();

  async function handleDelete() {
    await api.delete(`/${post.id}/`);
    onDelete();
  }

  async function handleEdit() {
    await api.patch(`/${post.id}/`, {
      title,
      content,
    });

    setIsEditing(false);
    onEdit();
  }

  return (
    <div className="post-card">
      {isEditing ? (
        <>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button onClick={handleEdit}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h4>{post.title}</h4>
          <span>@{post.username}</span>
          <p>{post.content}</p>

          {isOwner && (
            <div className="actions">
              <button onClick={() => setIsEditing(true)}>Edit</button>
              <button onClick={handleDelete}>Delete</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
