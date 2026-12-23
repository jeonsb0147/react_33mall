import Dropdown from "react-bootstrap/Dropdown";
import { useParams } from "react-router-dom";
import data from "../data";
import info from "../info";

console.log(info);
function Detail() {
  const { id } = useParams();
  //   console.log(i);

  const item = data.find((pro) => {
    return pro.id == id;
  });
  console.log(item);
  return (
    <div className="detail">
      <div className="left">
        <img src={item.img} alt={item.title} />
      </div>
      <div className="right">
        <p>{item.title}</p>
        <p>{`${item.price}원`}</p>
        <div className="line"></div>
        <p>
          <span className="front"> {`[토스페이]`}</span>
          {info.benefit}
        </p>
        <p>
          <span className="front"> {`[이벤트]`}</span>
          {info.benefit2}
        </p>
        <div className="line"></div>
        <p>
          {`배송 ${info.ship}`}
          <span>{`${info.ship2}`}</span>
        </p>
        <p>{info.ship3}</p>
        <p>
          {`배송비 ${info.ship4}원`}
          <span>{`(${info.ship5}원 이상 구매 시 무료배송)`}</span>
        </p>

        {item.list == "a" ? (
          <Dropdown>
            <Dropdown.Toggle variant="success" id="dropdown-basic">
              옵션선택
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item href="#/action-1">28인치 25온스</Dropdown.Item>
              <Dropdown.Item href="#/action-2">30인치 27온스</Dropdown.Item>
              <Dropdown.Item href="#/action-3">32인치 29온스</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <Dropdown>
            <Dropdown.Toggle variant="success" id="dropdown-basic">
              옵션선택
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item href="#/action-1">우투</Dropdown.Item>
              <Dropdown.Item href="#/action-2">좌투</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        )}
      </div>
    </div>
  );
}

export default Detail;
