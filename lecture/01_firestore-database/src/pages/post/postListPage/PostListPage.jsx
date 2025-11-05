import React, { useEffect, useState } from 'react';
import { getPosts } from '../../../services/postService';
import PostItem from '../../../components/post/postItem/PostItem';
import { useNavigate } from 'react-router-dom';

function PostListPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const fetchData = async () => {
      const response = await getPosts();
      setPosts(response);
    };
    fetchData();
    setIsLoading(false);
  }, []);

  return (
    <div className="postlistpage">
      <h2 className="postlistpage-title">게시글 목록</h2>
      <button
        className="postlistpage-regist-button"
        onClick={() => navigate('/posts/new')}
      >
        게시글 등록
      </button>
      <div className="postlistpage-list">
        {isLoading ? (
          <div>로딩 중...</div>
        ) : (
          posts.map((post) => (
            <PostItem post={post} mode="list" key={post.id} />
          ))
        )}
      </div>
    </div>
  );
}

export default PostListPage;
