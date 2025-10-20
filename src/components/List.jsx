const List = ({item, handleDeleteItem, handleDoneItem}) => {
  const {product, quantity, packed, id} = item;
  return (
  <li className="app-list__item">
    <span className="app-list__item__quantity">{quantity}</span>
    <p className="app-list__item__title" style={packed ? {textDecoration: 'line-through'} : {} }>{product}</p>
    <div>
      <button className="doneBtn" onClick={() => handleDoneItem(id)}>{packed ? 'Undone' : 'Done'}</button>
      <button className="deleteBtn" onClick={() => {handleDeleteItem(id)}}>Delete</button>
    </div>
  </li>
  );
}

export default List;