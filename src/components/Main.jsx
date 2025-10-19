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
    <div>
      <Form handleAddItem={handleAddItem} />
      <ul className="mainWrapper">
        {sortedItems.map((item) => (
          <List key={item.id} item={item} handleDeleteItem={handleDeleteItem} handleDoneItem={handleDoneItem} />
        ))}
      </ul>
      <div className="sortWrapper">
        <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by input</option>
          <option value="packed">Sort by packed</option>
        </select>
      </div>
    </div>
  )
}

export default Main;
