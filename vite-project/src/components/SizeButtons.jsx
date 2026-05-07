const SizeButtons = ({ increaseSize, decreaseSize }) => {
  return (
    <div>
      <button onClick={decreaseSize}>A-</button>
      <button onClick={increaseSize}>A+</button>
    </div>
  );
};
export default SizeButtons;


