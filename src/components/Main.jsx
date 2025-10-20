import List from "./List";
import Form from "./Form";
import {useState} from 'react';

function Main({items, handleAddItem, handleDeleteItem, handleDoneItem}) {
  const [sortBy, setSortBy] = useState('input');
  let sortedItems;

  if ( sortBy === 'input') {
    sortedItems = items;
  } else {
    sortedItems = items.slice().sort((a,b) => Number(a.packed) - Number(b.packed));
  }

  return (
    <div className="app-form">
      <div className="app-form__inner container">
        <h2>Add Item</h2>
        <Form handleAddItem={handleAddItem} />
      </div>
      <div className="app-list container">
        <h2 className="app-list__title">List</h2>
        <ul className="app-list__wrapper">
          {sortedItems.map((item) => (
            <List key={item.id} item={item} handleDeleteItem={handleDeleteItem} handleDoneItem={handleDoneItem} />
          ))}
        </ul>
        <div className="app-list__sort">
          <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="input">Sort by input</option>
            <option value="packed">Sort by packed</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default Main;
