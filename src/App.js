import logo from './logo.svg';
import './App.css';
import Home from './Home';

function App() {

  let parms = new URLSearchParams(window.location.search);
  let accountKey = parms.get('accountKey') || null;
  let childName = parms.get('childName') || null;
  return (
    <div className="App">
      <header className="bg-green-400">
        <div> Welcome to kid points</div>
      </header>
      <Home accountKey={accountKey} childName={childName}></Home>
    </div>
  );
}

export default App;
