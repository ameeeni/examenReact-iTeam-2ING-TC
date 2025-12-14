import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com";

export interface Post {
  id?: number;
  userId?: number;
  title: string;
  body: string;
}

export const getAllPosts = async () => {
  const res = await axios.get<Post[]>(`${API_URL}/posts`);
  return res.data;
};

export const getPostById = async (id: number) => {
  const res = await axios.get<Post>(`${API_URL}/posts/${id}`);
  return res.data;
};

export const addPost = async (post: Post) => {
  const res = await axios.post<Post>(`${API_URL}/posts`, post);
  return res.data;
};

export const editPost = async (id: number, post: Post) => {
  const res = await axios.put<Post>(`${API_URL}/posts/${id}`, post);
  return res.data;
};

export const deletePost = async (id: number) => {
  await axios.delete(`${API_URL}/posts/${id}`);
};
