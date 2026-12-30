import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";

function Chatbot() {
  const [ques, setQues] = useState(""); // 사용자가 질문저장
  const [msg, setMsg] = useState(["안녕하세요. NEXT BASE 입니다!"]); // 대화내용저장
  const [faq, setFaq] = useState([]); // firebase에서 가지고 온 질문, 답변 저장

  // firebase에 담긴 질문,내용을 가지고 오는 함수
  const getFaqs = async () => {
    const result = await getDocs(collection(db, "faqs"));
    // console.log(result);

    const data = result.docs.map((doc) => {
      //   console.log(doc);
      return doc.data();
    });

    setFaq(data);
  };

  useEffect(() => {
    getFaqs();
  }, []);

  const send = () => {
    // console.log("질문전송");
    const found = faq.find((item) => {
      return ques.includes(item.question);
    });
    // console.log(found);

    // 답변
    const answer = found
      ? found.answer
      : "죄송합니다. 해당 키워드에 대한 답변이 어렵습니다, 상담원을 통해 문의 해주세요";
    // console.log(answer);

    // 대화 내용을 추가
    console.log(msg);

    const newMsg = [...msg];
    newMsg.push(ques);
    newMsg.push(answer);

    setMsg(newMsg);
    setQues("");
  };

  return (
    <div className="chatbot">
      <div className="header">
        <p className="main-title01">NEXTBASE Chatbot</p>
        <p className="main-title02">안녕하세요. 찾아주셔서 감사합니다</p>
      </div>

      {/* <div>대화내용</div> */}
      <div className="chat-content">
        {msg.map((item, index) => {
          return (
            <div className="chat-msg" key={index}>
              {item}
            </div>
          );
        })}
      </div>

      <div className="chat-input">
        <input
          value={ques}
          onChange={(e) => setQues(e.target.value)}
          onKeyDown={(e) => {
            if (e.key == enter) {
              send();
            }
          }}
          placeholder="이곳에 문의내용을 적어주세요"
        />
        <button className="btn02" onClick={send}>
          <FontAwesomeIcon icon={faPaperPlane} />
        </button>
      </div>
    </div>
  );
}

export default Chatbot;
