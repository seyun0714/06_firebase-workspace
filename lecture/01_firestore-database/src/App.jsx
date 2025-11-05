import { Link, Routes, Route } from 'react-router-dom';
import MainPage from './pages/mainPage/MainPage';
import PostListPage from './pages/post/postListPage/PostListPage';
import PostDetailPage from './pages/post/postDetailPage/PostDetailPage';
import PostRegistPage from './pages/post/postRegistPage/PostRegistPage';
import PostEditPage from './pages/post/postEditPage/PostEditPage';

function App() {
  return (
    <>
      <nav>
        <Link to="/">홈</Link> | <Link to="/posts">게시글 목록</Link>
      </nav>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/posts" element={<PostListPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        <Route path="/posts/new" element={<PostRegistPage />} />
        <Route path="/posts/:id/edit" element={<PostEditPage />} />
      </Routes>
    </>
  );
}

export default App;
