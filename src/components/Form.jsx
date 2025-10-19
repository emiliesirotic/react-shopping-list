import {useState} from 'react';

const Form = ({handleAddItem}) => {
  const [product, setProduct] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(product){
      const newToDo = {
        id: Date.now(),
        packed: false,
        product,
        quantity,
      };
      handleAddItem(newToDo);
      setProduct('');
      setQuantity(1);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <select className="select" value={quantity} onChange={(e) => {
        setQuantity(Number(e.target.value));
      }}>
        { [...Array(20)].map((_, index) => (
          <option key={index+1} value={index+1}>{index+1}</option>
        ))}
      </select>
      <input type="text" placeholder="Enter a name" className="input" value={product} onChange={(e) => {
        setProduct(e.target.value);
      }} />
      <button type="submit" className="addBtn">Add</button>
    </form>
  )
}

export default Form;