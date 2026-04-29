import { useState } from 'react';

const Counter = () => {
  // Initialize state at 0
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '50px' }}>
      <h3>1. Counter Component</h3>
      <p>Current Count: <strong>{count}</strong></p>
      
      {/* Explain that setCount triggers a re-render */}
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
      <br />
      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </div>
  );
};

export default Counter;