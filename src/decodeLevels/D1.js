import Test from "../Randy";
const min = 1;
const max = 5;

const D1 = () => {
    //let num = random(min, max);
    return(
        <div className="DL1">
            <h1>Decode Level 1</h1>
            <div className="Number Itself">
               number is: <Test />
            </div>
            <form>
                <input 
                type="text" 
                required
                />
                <button>Submit</button>
            </form>
        </div>
    )
}

export default D1;