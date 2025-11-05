import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPost } from '../../../services/postService';
import PostItem from '../../../components/post/postItem/PostItem';

function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchPostData = async () => {
      setIsLoading(true);
      const response = await getPost(id);
      setPost(response);
      setIsLoading(false);
    };
    fetchPostData();
  }, []);

  return (
    <div>
      <h2>게시글 상세</h2>
      <button onClick={() => navigate('/posts')}>목록으로</button>
      {isLoading || !post ? (
        <div>로딩 중</div>
      ) : (
        <PostItem post={post} mode="detail" />
      )}
    </div>
  );
}

export default PostDetailPage;
