import { Link } from "react-router-dom";

function Card({ item }) {
  console.log(item);
  return (
    <li>
      <Link to={`/Product/${item.id}`}>
        <div className="imgbox">
          <img src={item.img} alt={item.title} />
        </div>
        <p className="title">{item.title}</p>
        <p className="content">{item.content}</p>
        <p className="price">{item.price}원</p>
      </Link>
    </li>
  );
}

export default Card;
