import { Link, Route, Switch } from "react-router-dom/cjs/react-router-dom.min";

const Decode = () => {
    return (
        <div>
            <h2>Time to Decode</h2>
            <h3>Select your level</h3>
            <Link to="/decodeLevels/D1">Level 1</Link>
            <Link to="/decodeLevels/D2">Level 2</Link>
            <Link to="/decodeLevels/D3">Level 3</Link>
            <Link to="/decodeLevels/D4">Level 4</Link>
            <Link to="/decodeLevels/D5">Level 5</Link>
            <Link to="/decodeLevels/D6">Level 6</Link>
            <Link to="/decodeLevels/D7">Level 7</Link>
            <Link to="/decodeLevels/D8">Level 8</Link>
        </div>
    )
}

export default Decode;