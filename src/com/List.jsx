import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  doc,
  deleteDoc,
} from "firebase/firestore";

function List() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(data);
    });
  }, []);

  const del = async (id) => {
    // console.log(id);
    await deleteDoc(doc(db, "posts", id));
  };

  return (
    <>
      <h2 className="list01">게시판 목록</h2>
      {posts.map((post) => {
        console.log(post);
        return (
          <div className="listbox">
            <div className="list-tbox">
              <h3 className="list-title">{post.title}</h3>
              <button
                type="button"
                className="b-d-btn"
                onClick={() => del(post.id)}
              >
                삭제
              </button>
            </div>
            <div className="list-line"></div>
            <h3 className="list-content">{post.content}</h3>
          </div>
        );
      })}
    </>
  );
}

export default List;
