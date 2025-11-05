import { db } from '../firebase/config.js';
import {
  addDoc,
  collection,
  setDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  arrayUnion,
  arrayRemove,
  increment,
  deleteField,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';

// 도서 관련 데이터 CRUD
/*
  books(collection) [
    문서(document) {
      title: "책 제목",  // 필드(field)
      author: "글쓴이",
      price: 10000,
      createdAt: "생성일",
    }, ...
  ]
*/

// 1) 새로운 도서(문서) 추가 (addDoc, collection)
// async function addBook() {
//   // addDoc("어떤 컬렉션", "어떤 데이터")
//   // Firestore 측에서 신규로 추가된 document 객체의 고유 ID 생성
//   const docRef = await addDoc(collection(db, 'books'), {
//     title: 'Firebase 정복하기',
//     author: '박세윤',
//     price: 15000,
//     createdAt: new Date(),
//   });
//   console.log(docRef.id);
// }

// addBook();

// 2) 새로운 도서(문서) 추가 (setDoc, doc)
const addBook = async () => {
  try {
    // 직접 고유 ID 지정
    await setDoc(
      doc(db, 'books', '1'),
      {
        title: '쏙쏙 이해되는 React',
        author: '박세윤',
        price: 23000,
        createAt: new Date(),
      },
      { merge: true } // 기존 필드 유지 여부
    );
  } catch (error) {
    console.log(error);
  }
};

addBook();

// 3) 문서 조회 - 전체 문서 조회 (getDocs)
// const getBooks = async () => {
//   const querySnap = await getDocs(collection(db, 'books'));
//   console.log(querySnap.size); // 조회된 문서 개수
//   console.log(querySnap.empty); // 조회된 문서가 비어있는지 여부
//   // console.log(querySnap.docs); // 조회된 문서 목록
//   const books = [];
//   querySnap.docs.forEach((doc) => {
//     books.push({
//       id: doc.id,
//       ...doc.data(),
//     });
//   });

//   console.table(books);
//   process.exit();
// };

// getBooks();

// 4) 단일 문서 조회(doc, getDoc)
// const getBook = async () => {
//   const docSnap = await getDoc(doc(db, 'books', '1'));

//   if (docSnap.exists()) {
//     console.log(docSnap.id, docSnap.data());
//   } else {
//     console.log('도서를 찾을 수 없습니다.');
//   }

//   process.exit();
// };

// getBook();

// 5) 특정 필드 업데이트
// const updateBook = async () => {
//   try {
//     const bookRef = doc(db, 'books', '1');
//     await updateDoc(bookRef, {
//       price: 11000,
//       author: '프론트',
//       createdAt: serverTimestamp(), // 서버 기준으로 설정
//     });
//   } catch (error) {
//     console.log(error);
//   }
//   process.exit();
// };

// updateBook();

// 6) 중첩 필드 업데이트
// const updateBook = async () => {
//   const bookRef = doc(db, 'books', '1');
//   await updateDoc(bookRef, {
//     'detail.one': 'detail1',
//     'detail.two': 'detail2',
//   });
//   process.exit();
// };

// updateBook();

// 7) 배열 필드 업데이트
// const updateBook = async () => {
//   const bookRef = doc(db, 'books', '1');
//   await updateDoc(bookRef, {
//     // 요소 추가
//     tags: arrayUnion('프론트엔드', 'React', 'Backend'),
//   });
//   await updateDoc(bookRef, {
//     // 요소 제거
//     tags: arrayRemove('Backend'),
//   });
//   process.exit();
// };

// updateBook();

// 8) 숫자 필드 증가 / 감소
// const updateBook = async () => {
//   const bookRef = doc(db, 'books', '1');

//   await updateDoc(bookRef, {
//     stock: increment(1),
//   });
//   process.exit();
// };

// updateBook();

// 9) 필드 삭제
// const deleteBookField = async () => {
//   const bookRef = doc(db, 'books', '1');
//   await updateDoc(bookRef, {
//     detail: deleteField(),
//   });
//   process.exit();
// };

// deleteBookField();

// 10) 문서 삭제
// const deleteBook = async () => {
//   const bookRef = doc(db, 'books', '1');
//   await deleteDoc(bookRef);
//   process.exit();
// };

// deleteBook();
