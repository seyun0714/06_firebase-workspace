import React, { useEffect, useState } from 'react';
import PostForm from '../../../components/post/postForm/PostForm';
import { useParams } from 'react-router-dom';
import { getPost } from '../../../services/postService';

function PostEditPage() {
  const { id } = useParams();
  const [post, setPost] = useState();

  useEffect(() => {
    const fetchPostData = async () => {
      const response = await getPost(id);
      setPost(response);
    };
    fetchPostData();
  }, []);

  return <div>{post && <PostForm post={post} mode="edit" />}</div>;
}

export default PostEditPage;
