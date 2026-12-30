import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import List from "./List";

function Board() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault(); // 새로고침을 막아주는것?
    await addDoc(collection(db, "posts"), {
      title,
      content,
      createdAt: serverTimestamp(),
    });
    setTitle("");
    setContent("");
  };

  return (
    <div className="board">
      <h2>자유게시판</h2>
      <p>Next Base와 관련된 자유로운 문의 게시판입니다.</p>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label className="f-title">제목</Form.Label>
          <Form.Control
            type="text"
            placeholder="제목을 입력해주세요"
            value={title}
            onChange={(e) => {
              console.log(e);
              return setTitle(e.target.value);
            }}
          />
        </Form.Group>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label className="f-title">문의내용</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={content}
            onChange={(e) => {
              return setContent(e.target.value);
            }}
          />
        </Form.Group>
        <Button className="b-w-btn" variant="info" type="submit">
          글쓰기
        </Button>
      </Form>
      <List />
    </div>
  );
}

export default Board;
