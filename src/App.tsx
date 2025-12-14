import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import Posts from "./components/Posts";
import PostDetails from "./components/PostDetails";
import AddPost from "./components/AddPost";
import UpdatePost from "./components/UpdatePost";

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetails />} />
        <Route path="/add-post" element={<AddPost />} />
        <Route path="/posts/:id/update" element={<UpdatePost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
