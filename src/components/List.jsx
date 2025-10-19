const List = ({item, handleDeleteItem, handleDoneItem}) => {
  const {product, quantity, packed, id} = item;
  return (
  <li className="listWrapper">
    <span>{quantity}</span>
    <p style={packed ? {textDecoration: 'line-through'} : {} }>{product}</p>
    <div>
      <button className="doneBtn" onClick={() => handleDoneItem(id)}>{packed ? 'Undone' : 'Done'}</button>
      <button className="deleteBtn" onClick={() => {handleDeleteItem(id)}}>Delete</button>
    </div>
  </li>
  );
}

export default List;