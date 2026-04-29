import { useState } from 'react';

const Toggle = () => {
  const [isOn, setIsOn] = useState(false);

  const toggleStyle = {
    width: '80px', 
    marginLeft: '45%',
    padding: '15px',
    marginTop: '10px',
    backgroundColor: isOn ? '#2ecc71' : '#e74c3c',
    color: 'white',
    transition: '0.5s',
    borderRadius: '20px',
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '50px'}}>
      <h3>2. Toggle Button</h3>
      <div style={toggleStyle}>
        The Switch is {isOn ? "ON" : "OFF"}
      </div>
      <button onClick={() => setIsOn(!isOn)} style={{ marginTop: '10px', cursor: 'pointer' }}>
        Flip Switch
      </button>
    </div>
  );
};

export default Toggle;