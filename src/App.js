import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Hello from './salut/Hello';
import Hey from './hey/Hey';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="nav">
          <Link to="/hello">Hello</Link>
          <Link to="/hey">Hey</Link>
        </nav>

        <Routes>
          <Route path="/hello" element={<Hello />} />
          <Route path="/hey" element={<Hey />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
