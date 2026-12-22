function Card({ item }) {
  console.log(item);
  return (
    <li>
      <p>
        <img src={item.img} alt={item.title} />
      </p>
      <p className="title">{item.title}</p>
      <p className="content">{item.content}</p>
      <p className="price">{item.price}원</p>
    </li>
  );
}

export default Card;
