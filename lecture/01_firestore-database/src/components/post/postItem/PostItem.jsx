import { useNavigate } from 'react-router-dom';
import './PostItem.css';
import { deletePost } from '../../../services/postService';

function PostItem({ post, mode }) {
  const navigate = useNavigate();
  const handlePostClick = () => {
    if (mode === 'list') {
      // /posts/해당게시글ID
      navigate(`/posts/${post.id}`);
    }
  };

  const handlePostDeleteClick = async () => {
    if (confirm('정말 삭제하시겠습니까?')) {
      await deletePost(post.id);
      navigate('/posts');
    }
  };

  const handlePostEditClick = () => {
    navigate(`/posts/${post.id}/edit`);
  };

  return (
    <div className="postitem" onClick={handlePostClick}>
      <div className="postitem-title">
        {post.title}{' '}
        {mode === 'list' && `(${post.createdAt.toDate().toLocaleString()})`}
        {mode === 'detail' && (
          <div className="postitem-detail">
            <p className="postitem-content">{post.content}</p>
            <button
              className="postitem-edit-button"
              onClick={handlePostEditClick}
            >
              수정
            </button>
            <button
              className="postitem-delete-button"
              onClick={handlePostDeleteClick}
            >
              삭제
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PostItem;
