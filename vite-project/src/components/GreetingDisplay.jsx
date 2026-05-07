const GreetingDisplay = ({ greeting, fontSize }) => {
  return <h2 style={{ fontSize: `${fontSize}px` }}>{greeting}</h2>;
};

export default GreetingDisplay;
