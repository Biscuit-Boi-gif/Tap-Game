import { Link } from "react-router-dom/cjs/react-router-dom.min";

const GameButtons = () => {
    return (
        <div className="gameButtons">
            <Link to="/Encode">Encode</Link>
            <Link to="/Decode">Decode</Link>
        </div>
    )
}

export default GameButtons;