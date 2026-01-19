import logo from './logo.svg';
import './App.css';

import {
  NewHomes
 } from './ui-components';

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-left">
          <h2 className="app-name">Minority X-Change</h2>
        </div>
   
      <div className="nav-right">
        <button className="nav-btn nav-browser">Browse</button>
        <button className="nav-btn nav-siginin">Sign In</button>
      </div>
    </nav>

    <main className="main-page">
      {/* <NewHomes /> */}
    </main>
   </div>
    
  );
}

export default App;