import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllPosts, deletePost } from "../service/api";
import type { Post } from "../service/api";

const Posts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllPosts().then(setPosts).catch(console.error);
  }, []);

  const handleDelete = async (id: number | undefined) => {
    if (!id) return;
    await deletePost(id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "24px" }}>Posts</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "16px",
        }}
      >
        {posts.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "12px 16px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <h3 style={{ marginTop: 0 }}>{p.title}</h3>
            <p style={{ flexGrow: 1 }}>{p.body}</p>

            <div
              style={{
                marginTop: "12px",
                display: "flex",
                justifyContent: "space-between",
                gap: "8px",
              }}
            >
              <Link to={`/posts/${p.id}`}>Details</Link>
              <button onClick={() => navigate(`/posts/${p.id}/update`)}>
                Update
              </button>
              <button onClick={() => handleDelete(p.id!)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Posts;
