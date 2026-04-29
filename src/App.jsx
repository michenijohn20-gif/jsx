import Counter from './Counter.jsx';
import Toggle from './Toggle.jsx';
import Profile from './Profile.jsx';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Introduction to React State</h1>
      <hr />
      <Counter />
      <Toggle />
      <Profile />
    </div>
  );
}

export default App;