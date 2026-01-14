import { Link, Route, Switch } from "react-router-dom/cjs/react-router-dom.min";

const Decode = () => {
    return (
        <div>
            <h2>Time to Decode</h2>
            <h3>Select your level</h3>
            <Link to="/decodeLevels/D1">Level 1</Link>
        </div>
    )
}

export default Decode;