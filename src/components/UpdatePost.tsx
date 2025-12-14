import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPostById, editPost } from "../service/api";
import type { Post } from "../service/api";


const UpdatePost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<Post>({ title: "", body: "" });

  useEffect(() => {
    if (!id) return;
    getPostById(Number(id)).then((data) => {
      setPost({ title: data.title, body: data.body });
    });
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    await editPost(Number(id), post);
    navigate("/posts");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Update Post</h2>
      <input
        value={post.title}
        onChange={(e) => setPost({ ...post, title: e.target.value })}
      />
      <textarea
        value={post.body}
        onChange={(e) => setPost({ ...post, body: e.target.value })}
      />
      <button type="submit">Update</button>
    </form>
  );
};

export default UpdatePost;
