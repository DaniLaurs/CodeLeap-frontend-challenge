import { useEffect, useState } from "react";
import { api } from "./services/api";
import { UsernameScreen } from "./components/UsernameScreen";
import { CreatePost } from "./components/CreatePost";
import { PostCard } from "./components/PostCard";

interface Post {
  id: number;
  username: string;
  title: string;
  content: string;
  created_datetime: string;
}

function App() {
  const [username, setUsername] = useState<string | null>(
    localStorage.getItem("username")
  );
  const [posts, setPosts] = useState<Post[]>([]);

  async function loadPosts() {
    const response = await api.get("/");
    setPosts(response.data.results);
  }

  useEffect(() => {
    loadPosts();
  }, []);

  if (!username) {
    return <UsernameScreen onSave={setUsername} />;
  }

  return (
    <div className="app">
      <h1>CodeLeap Network</h1>

      <CreatePost username={username} onPostCreated={loadPosts} />

        {posts.map((post) => (
      <PostCard
        key={post.id}
        post={post}
        currentUser={username}
        onDelete={loadPosts}
        onEdit={loadPosts}
      />
    ))}

    </div>
  );
}

export default App;
