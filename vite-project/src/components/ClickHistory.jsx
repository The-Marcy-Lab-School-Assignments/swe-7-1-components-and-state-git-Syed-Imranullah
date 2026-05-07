const ClickHistory = ({ history, clearHistory }) => {
  return (
    <div>
      <h3>History</h3>

      {history.length === 0 ? (
        <p>No selection yet</p>
      ) : (
        <ul>
          {history.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}

      <button onClick={clearHistory}>Clear History</button>
    </div>
  );
};

export default ClickHistory;
