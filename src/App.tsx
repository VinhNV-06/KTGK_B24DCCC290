import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./pages/PostList";
import PostDetail from "./pages/PostDetail";
import PostForm from "./components/PostForm";

export interface Post {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
  content: string;
  category: string;
  date: string;
}

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Khám phá React Hooks",
      author: "Vinh",
      thumbnail: "https://via.placeholder.com/150",
      content:
        "React Hooks giúp bạn dùng state và lifecycle mà không cần class component.",
      category: "Công nghệ",
      date: "2025-10-01",
    },
    {
      id: 2,
      title: "Ẩm thực đường phố Hà Nội",
      author: "Lan",
      thumbnail: "https://via.placeholder.com/150",
      content:
        "Ẩm thực đường phố Việt Nam luôn hấp dẫn du khách bởi hương vị đặc trưng.",
      category: "Ẩm thực",
      date: "2025-10-02",
    },
    {
      id: 3,
      title: "Du lịch Đà Lạt mùa thu",
      author: "An",
      thumbnail: "https://via.placeholder.com/150",
      content:
        "Đà Lạt mang vẻ đẹp mộng mơ với khí hậu se lạnh và hoa nở khắp nơi.",
      category: "Du lịch",
      date: "2025-10-03",
    },
    {
      id: 4,
      title: "Làm việc hiệu quả tại nhà",
      author: "Tú",
      thumbnail: "https://via.placeholder.com/150",
      content:
        "Kỹ năng quản lý thời gian và tạo không gian làm việc giúp bạn hiệu quả hơn.",
      category: "Đời sống",
      date: "2025-10-04",
    },
    {
      id: 5,
      title: "Học TypeScript cho người mới",
      author: "Minh",
      thumbnail: "https://via.placeholder.com/150",
      content:
        "TypeScript giúp bạn phát hiện lỗi ngay khi viết code thay vì khi chạy.",
      category: "Công nghệ",
      date: "2025-10-05",
    },
  ]);

  const navigate = useNavigate();

  const addPost = (post: Post) => {
    setPosts([
      ...posts,
      { ...post, id: Date.now(), date: new Date().toISOString().split("T")[0] },
    ]);
    alert("Đăng bài thành công!");
    navigate("/");
  };

  const updatePost = (id: number, updated: Post) => {
    setPosts(
      posts.map((p) => (p.id === id ? { ...updated, id, date: p.date } : p))
    );
    alert("Cập nhật thành công!");
    navigate(`/posts/${id}`);
  };

  const deletePost = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<PostList posts={posts} onDelete={deletePost} />}
        />
        <Route
          path="/posts/:id"
          element={<PostDetail posts={posts} onDelete={deletePost} />}
        />
        <Route path="/create" element={<PostForm onSubmit={addPost} />} />
        <Route
          path="/posts/edit/:id"
          element={<PostForm posts={posts} onUpdate={updatePost} />}
        />
      </Routes>
    </div>
  );
};

export default App;
