function Footer({items}) {
  const total = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = ( numPacked / total ) * 100;
  return <div className="footerWrapper">
    <p>Total of Items: {total}</p>
    {percentage === 100 ? (
      <p>Shopping completed</p>
    ) : (
      <p>Completed Items: {numPacked} ({percentage}%)</p>
    )}
  </div>;
}

export default Footer;
