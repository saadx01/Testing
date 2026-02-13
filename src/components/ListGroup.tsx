export default function ListGroup() {
  const items = ["first", "second", "third", "fourth", "fifth"];
  return (
    <div>
      <h1>List Group</h1>
      <ul className="list-group">
        {items.map((item) => (
          <li className="list-group-item" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
