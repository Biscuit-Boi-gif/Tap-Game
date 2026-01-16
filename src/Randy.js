import useFetch from './useFetch'
const random = (min, max) => Math.floor((Math.random() * (max - min)) + min);

const Test = async () => {
    const {data: codes, error, isPending} = useFetch('http://localhost:8000/codes/');
    let rand = new Array (await fetch('http://localhost:8000/codes/1'));
    let bob = new Array(rand.json());
    const retrunval = JSON.stringify( bob);
    return(
    <div>
        value is:{retrunval}
    </div>
);
}

export default Test;
//export default random;