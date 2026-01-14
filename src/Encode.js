import { Link } from "react-router-dom/cjs/react-router-dom.min";

const Encode = () => {
    return(
        <div className="ELS">
        <h2>Time to Encode</h2>
            <h3>Select your level</h3>
                <Link to="/decodeLevels/E1">Level 1</Link>
                <Link to="/decodeLevels/E2">Level 2</Link>
                <Link to="/decodeLevels/E3">Level 3</Link>
                <Link to="/decodeLevels/E4">Level 4</Link>
                <Link to="/decodeLevels/E5">Level 5</Link>
                <Link to="/decodeLevels/E6">Level 6</Link>
                <Link to="/decodeLevels/E7">Level 7</Link>
                <Link to="/decodeLevels/E8">Level 8</Link>
            </div>
    )
}

export default Encode;