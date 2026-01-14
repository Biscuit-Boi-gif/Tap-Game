import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>Learn Tap!</h1>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/decode" style={{ 
          color: 'white', 
          backgroundColor: '#f1356d',
          borderRadius: '8px' 
        }}>Decode</Link>
        <Link to="/encode" style={{ 
          color: 'white', 
          backgroundColor: '#f1356d',
          borderRadius: '8px' 
        }}>Encode</Link>
      </div>
    </nav>
  );
}
 
export default Navbar;