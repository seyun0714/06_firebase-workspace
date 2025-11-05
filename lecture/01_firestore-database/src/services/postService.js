/*
  게시글 CRUD

  posts [
    {
      title: "",
      content: "",
      createdAt: Timestamp,
    }
  ]
*/

import { db } from '../firebase/config.js';
import {
  collection,
  doc,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  orderBy,
  query,
} from 'firebase/firestore';

const COLLECTION_NAME = 'posts';

/**
 * 게시글을 등록하는 함수
 * @param {Object} postData
 * @returns {String} t생성된 게시글 ID
 */
const createPost = async (postData) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      ...postData,
      createdAt: serverTimestamp(),
    });
    console.log('게시글 생성 완료. 생성된 게시글 ID: ', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('게시글 등록 오류');
    throw error;
  }
};

// createPost({
//   title: '게시글1',
//   content: '내용1',
// });

// createPost({
//   title: '게시글2',
//   content: '내용2',
// });

/**
 * 전체 게시글 조회 함수
 * @returns {Array<Object>} 게시글 객체가 담긴 배열
 */
const getPosts = async () => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);

    const posts = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return posts;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// console.log(await getPosts());

const getPost = async (postId) => {
  try {
    const docSnap = await getDoc(doc(db, COLLECTION_NAME, postId));
    if (docSnap.exists()) {
      const post = { id: docSnap.id, ...docSnap.data() };
      return post;
    } else {
      console.error('해당하는 게시물이 없습니다.');
    }
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// console.log(await getPost('YOuF8rBErfpBca2c1lej'));

/**
 * 게시글 수정 함수
 * @param {string} postId
 * @param {Object} postData
 */
const updatePost = async (postId, postData) => {
  try {
    await updateDoc(doc(db, COLLECTION_NAME, postId), postData);
    console.log('게시글 수정 완료');
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// await updatePost('YOuF8rBErfpBca2c1lej', { title: '수정된 게시글1' });
// console.log(await getPost('YOuF8rBErfpBca2c1lej'));

/**
 * 게시글 삭제 함수
 * @param {string} postId
 */
const deletePost = async (postId) => {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, postId));
    console.log('게시글 삭제 완료');
  } catch (error) {
    console.error(error);
    throw error;
  }
};

// await deletePost('YOuF8rBErfpBca2c1lej');
// console.log(await getPost('YOuF8rBErfpBca2c1lej'));

export { createPost, getPost, getPosts, updatePost, deletePost };
