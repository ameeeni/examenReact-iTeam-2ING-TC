import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostById } from "../service/api";
import type { Post } from "../service/api";


const PostDetails = () => {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    getPostById(Number(id))
      .then((data) => {
        if (!data || !data.id) {
          setNotFound(true);
        } else {
          setPost(data);
        }
      })
      .catch(() => setNotFound(true));
  }, [id]);

  if (notFound) return <p>Post does not exist</p>;

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </div>
  );
};

export default PostDetails;
