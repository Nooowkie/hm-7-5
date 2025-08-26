import { useEffect, useState } from "react";
import axios from "axios";
import "./Posts.css";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/posts");
        setPosts(response.data.posts);
      } catch (error) {
        console.error("Ошибка при получении постов:", error);
      }
    };
    fetchPosts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("https://dummyjson.com/posts/add", {
        title,
        body,
        userId: 1,
      });
      console.log("Успешно добавлен пост:", response.data);

      setMessage("✅ Пост успешно добавлен!");
      setTitle("");
      setBody("");

      setPosts([response.data, ...posts]);
    } catch (error) {
      console.error("Ошибка при добавлении поста:", error);
      setMessage("❌ Ошибка при добавлении поста!");
    }
  };

  return (
    <div className="posts-container">
      <h2>Добавить новый пост</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Заголовок"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Текст поста"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
        <button type="submit">Добавить пост</button>
      </form>

      {message && <p className="message">{message}</p>}

      <h2>Список постов</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id} className="post-item">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;
