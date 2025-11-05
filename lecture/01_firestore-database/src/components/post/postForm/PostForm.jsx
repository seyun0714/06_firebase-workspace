import { useEffect, useState } from 'react';
import { createPost, updatePost } from '../../../services/postService';
import { useNavigate } from 'react-router-dom';

function PostForm({ post, mode }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  useEffect(() => {
    if (mode === 'edit') {
      setFormData({ title: post.title, content: post.content });
    }
  }, []);

  const handleChangeInput = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmitClick = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.content) {
      alert('모든 입력 값을 입력해주세요.');
      return;
    }

    setIsButtonDisabled(true);
    if (mode === 'edit') {
      await updatePost(post.id, formData);
    } else if (mode === 'create') {
      await createPost(formData);
    }
    setIsButtonDisabled(false);
    navigate('/posts');
  };

  return (
    <form>
      <input
        type="text"
        id="title"
        placeholder="제목"
        value={formData.title}
        onChange={(e) => handleChangeInput(e)}
      />
      <br />
      <textarea
        id="content"
        placeholder="내용"
        value={formData.content}
        onChange={(e) => handleChangeInput(e)}
      />
      <br />
      <button
        type="submit"
        onClick={(e) => handleSubmitClick(e)}
        disabled={isButtonDisabled}
      >
        {mode === 'edit' ? '수정하기' : '등록하기'}
      </button>
    </form>
  );
}

export default PostForm;
